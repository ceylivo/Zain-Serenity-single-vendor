import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/dbConnect";
import Booking from "@/models/Booking";
import Room from "@/models/Room";
import User from "@/models/User";
import { isRoomAvailable } from "@/lib/checkAvailability";
import { parseBookingDate, validateBookingInput } from "@/lib/bookingValidation";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let payload: Record<string, unknown>;
  try { payload = await req.json(); }
  catch { return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 }); }

  const { roomId, checkIn: rawCheckIn, checkOut: rawCheckOut, guests, children = 0, specialRequests = "" } = payload;
  const errors = validateBookingInput({ checkIn: rawCheckIn, checkOut: rawCheckOut, guests, children });
  if (errors.length) return NextResponse.json({ error: errors.join(" ") }, { status: 400 });
  if (typeof roomId !== "string" || !mongoose.isValidObjectId(roomId)) {
    return NextResponse.json({ error: "A valid room is required." }, { status: 400 });
  }
  if (typeof specialRequests !== "string" || specialRequests.length > 1000) {
    return NextResponse.json({ error: "Special requests must be 1,000 characters or fewer." }, { status: 400 });
  }

  const checkIn = parseBookingDate(rawCheckIn);
  const checkOut = parseBookingDate(rawCheckOut);
  if (!checkIn || !checkOut) return NextResponse.json({ error: "Invalid booking dates." }, { status: 400 });

  await dbConnect();
  const room = await Room.findOne({ _id: roomId, status: "active" }).select("price discount capacity").lean();
  if (!room) return NextResponse.json({ error: "This room is unavailable for booking." }, { status: 404 });

  if ((guests as number) + (children as number) > room.capacity) {
    return NextResponse.json({ error: `This room accommodates up to ${room.capacity} guests.` }, { status: 400 });
  }
  if (!(await isRoomAvailable(roomId, checkIn, checkOut))) {
    return NextResponse.json({ error: "Room not available for selected dates." }, { status: 409 });
  }

  const nights = Math.round((checkOut.getTime() - checkIn.getTime()) / 86_400_000);
  const discount = Math.min(100, Math.max(0, Number(room.discount || 0)));
  const nightlyRate = Number(room.price) * (1 - discount / 100);
  const subtotal = nightlyRate * nights;
  // Match the 10% tax estimate displayed by the demo checkout.
  const totalPrice = Number((subtotal + Math.round(subtotal * 0.1)).toFixed(2));
  if (!Number.isFinite(totalPrice) || totalPrice <= 0) {
    return NextResponse.json({ error: "The room price is not configured correctly. Please contact the property." }, { status: 422 });
  }

  try {
    const booking = await Booking.create({
      userId: session.user.id, roomId, checkIn, checkOut, guests, children,
      totalPrice, specialRequests: specialRequests.trim(),
    });
    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    console.error("Booking creation failed:", error);
    return NextResponse.json({ error: "Unable to create booking right now." }, { status: 500 });
  }
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await dbConnect();

  if (session.user.role === "admin") {
    const allBookings = await Booking.find({}).sort({ createdAt: -1 }).limit(500).lean();
    const roomIds = [...new Set(allBookings.map((booking) => booking.roomId))];
    const userIds = [...new Set(allBookings.map((booking) => booking.userId))];
    const [rooms, users] = await Promise.all([
      Room.find({ _id: { $in: roomIds } }, "name").lean(),
      User.find({ _id: { $in: userIds } }, "email").lean(),
    ]);
    const roomMap = new Map(rooms.map((room) => [room._id.toString(), room.name]));
    const userMap = new Map(users.map((user) => [user._id.toString(), user.email]));
    return NextResponse.json(allBookings.map((booking) => ({
      ...booking,
      roomName: roomMap.get(booking.roomId) || "Deleted Room",
      userEmail: userMap.get(booking.userId) || "Unknown User",
    })));
  }

  const userBookings = await Booking.find({ userId: session.user.id }).sort({ createdAt: -1 }).limit(100).lean();
  const roomIds = [...new Set(userBookings.map((booking) => booking.roomId))];
  const rooms = await Room.find({ _id: { $in: roomIds } }, "name").lean();
  const roomMap = new Map(rooms.map((room) => [room._id.toString(), room.name]));
  return NextResponse.json(userBookings.map((booking) => ({
    ...booking, roomName: roomMap.get(booking.roomId) || "Deleted Room",
  })));
}
