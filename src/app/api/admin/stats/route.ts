import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/dbConnect";
import Booking from "@/models/Booking";
import Room from "@/models/Room";
import Review from "@/models/Review";
import { expireStalePendingBookings } from "@/lib/checkAvailability";
import PropertySettings from "@/models/PropertySettings";
import { getPropertyDateBounds, getPropertyDateKey } from "@/lib/propertyTime";
import HousekeepingTask from "@/models/HousekeepingTask";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();
  await expireStalePendingBookings();

  // Base stats
  const allBookings = await Booking.find({}).lean();
  const totalBookings = allBookings.length;
  const revenueStatuses = new Set(["confirmed", "checked_in", "checked_out"]);
  const totalRevenue = allBookings.filter((booking) => revenueStatuses.has(booking.status)).reduce((sum, b) => sum + b.totalPrice, 0);

  const statusCounts = allBookings.reduce((acc, b) => {
    acc[b.status] = (acc[b.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Revenue last 7 days
  const propertySettings = await PropertySettings.findOne({ key: "default" }).select("timezone").lean();
  const timezone = propertySettings?.timezone || "Indian/Mauritius";
  const now = new Date();
  const { start: todayStart, end: todayEnd } = getPropertyDateBounds(now, timezone);
  const sevenDaysAgo = new Date(todayStart.getTime() - 6 * 86_400_000);
  const bookingsLast7Days = await Booking.find({
    createdAt: { $gte: sevenDaysAgo },
    status: { $in: ["confirmed", "checked_in", "checked_out"] },
  }).lean();
  const revenueByDay: { date: string; total: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const day = new Date(todayStart.getTime() - i * 86_400_000);
    const dayStr = day.toISOString().slice(0, 10);
    const dayBookings = bookingsLast7Days.filter((b) => {
      const created = new Date(b.createdAt);
      return getPropertyDateKey(created, timezone) === dayStr;
    });
    const dayTotal = dayBookings.reduce((sum, b) => sum + b.totalPrice, 0);
    revenueByDay.push({ date: dayStr, total: dayTotal });
  }

  const upcomingCheckins = await Booking.countDocuments({
    checkIn: { $gte: todayStart },
    status: "confirmed",
  });

  const activeRooms = await Room.find({ status: "active" }).select("_id").lean();
  const openHousekeepingRoomIds = await HousekeepingTask.distinct("roomId", { status: { $in: ["needs_cleaning", "in_progress", "maintenance"] } });
  const openHousekeepingSet = new Set(openHousekeepingRoomIds.map(String));
  const activeRoomIdSet = new Set(activeRooms.map((room) => room._id.toString()).filter((id) => !openHousekeepingSet.has(id)));
  const totalRooms = activeRoomIdSet.size;
  const bookedRoomIds = await Booking.distinct("roomId", {
    checkIn: { $lt: new Date(todayStart.getTime() + 86400000) },
    checkOut: { $gt: todayStart },
    status: { $in: ["confirmed", "checked_in"] },
  });
  const occupiedRooms = bookedRoomIds.filter((id) => activeRoomIdSet.has(String(id))).length;
  const occupancyRate = totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0;

  // Room‑wise revenue (last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const recentBookings = await Booking.find({
    createdAt: { $gte: thirtyDaysAgo },
    status: { $in: ["confirmed", "checked_in", "checked_out"] },
  }).lean();

  const roomRevenueMap: Record<string, number> = {};
  for (const b of recentBookings) {
    roomRevenueMap[b.roomId] = (roomRevenueMap[b.roomId] || 0) + b.totalPrice;
  }

  // Fetch room names
  const rooms = await Room.find({}, "name").lean();
  const roomNameMap: Record<string, string> = {};
  for (const r of rooms) {
    roomNameMap[r._id.toString()] = r.name;
  }

  const roomRevenue = Object.entries(roomRevenueMap).map(([roomId, rev]) => ({
    roomId,
    roomName: roomNameMap[roomId] || "Unknown Room",
    revenue: rev,
  }));

  // Average rating per room
  const reviews = await Review.find({}).lean();
  const ratingMap: Record<string, { sum: number; count: number }> = {};
  for (const rev of reviews) {
    if (!ratingMap[rev.roomId]) ratingMap[rev.roomId] = { sum: 0, count: 0 };
    ratingMap[rev.roomId].sum += rev.rating;
    ratingMap[rev.roomId].count += 1;
  }
  const roomRating = Object.entries(ratingMap).map(([roomId, data]) => ({
    roomId,
    roomName: roomNameMap[roomId] || "Unknown Room",
    avgRating: data.count > 0 ? Math.round((data.sum / data.count) * 10) / 10 : 0,
  }));

  return NextResponse.json({
    totalBookings,
    totalRevenue,
    statusCounts,
    revenueLast7Days: revenueByDay,
    upcomingCheckins,
    totalRooms,
    occupancyRate,
    roomRevenue,
    roomRating,
  }, { headers: { "Cache-Control": "private, no-store" } });
}