import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Room from "@/models/Room";
import Booking from "@/models/Booking";
import HousekeepingTask from "@/models/HousekeepingTask";
import mongoose from "mongoose";
import AdminAuditLog from "@/models/AdminAuditLog";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

async function isAdmin() {
  const session = await getServerSession(authOptions);
  return session?.user?.role === "admin";
}

// ✅ GET – fetch single room (admin only)
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  await dbConnect();

  try {
    const room = await Room.findById(id).lean();
    if (!room) return NextResponse.json({ error: "Room not found" }, { status: 404 });
    return NextResponse.json(room, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch room" }, { status: 500 });
  }
}

// PUT update room
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) return NextResponse.json({ error: "Invalid room ID." }, { status: 400 });
  let data: Record<string, unknown>;
  try { data = await req.json(); } catch { return NextResponse.json({ error: "Invalid request body." }, { status: 400 }); }
  await dbConnect();

  try {
    const allowed = ["name", "description", "price", "image", "images", "capacity", "amenities", "status", "isFeatured", "isNewRoom", "view", "roomType", "bedType", "size", "discount"];
    const safeUpdate = Object.fromEntries(Object.entries(data).filter(([key]) => allowed.includes(key)));
    if (safeUpdate.status === "active" && await HousekeepingTask.exists({ roomId: id, status: { $in: ["needs_cleaning", "in_progress", "maintenance"] } })) return NextResponse.json({ error: "Complete all open housekeeping tasks before making this room available." }, { status: 409 });
    const room = await Room.findByIdAndUpdate(id, { $set: safeUpdate }, { new: true, runValidators: true });
    if (!room) return NextResponse.json({ error: "Room not found" }, { status: 404 });
    await AdminAuditLog.create({ actorId: (await getServerSession(authOptions))?.user?.id || "unknown", action: "room.updated", entityType: "room", entityId: id, summary: "Room details updated" });
    return NextResponse.json(room, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update room" }, { status: 400 });
  }
}

// DELETE room
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) return NextResponse.json({ error: "Invalid room ID." }, { status: 400 });
  await dbConnect();

  try {
    const room = await Room.findById(id);
    if (!room) return NextResponse.json({ error: "Room not found" }, { status: 404 });
    const hasHistory = await Booking.exists({ roomId: id });
    if (hasHistory) {
      room.status = "inactive";
      await room.save();
    } else {
      await Room.deleteOne({ _id: id });
    }
    const actor = await getServerSession(authOptions);
    await AdminAuditLog.create({ actorId: actor?.user?.id || "unknown", action: hasHistory ? "room.archived" : "room.deleted", entityType: "room", entityId: id, summary: hasHistory ? "Room archived to preserve reservation history" : "Room deleted" });
    return NextResponse.json({ success: true, archived: Boolean(hasHistory) });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete room" }, { status: 500 });
  }
}

// PATCH – toggle status / featured / isNewRoom (✅ renamed)
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin()))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) return NextResponse.json({ error: "Invalid room ID." }, { status: 400 });
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request body." }, { status: 400 }); }
  const { status, isFeatured, isNewRoom } = body;
  if (status !== undefined && !["active", "inactive", "maintenance"].includes(String(status))) return NextResponse.json({ error: "Invalid room status." }, { status: 400 });
  if (isFeatured !== undefined && typeof isFeatured !== "boolean") return NextResponse.json({ error: "Featured must be a boolean." }, { status: 400 });
  if (isNewRoom !== undefined && typeof isNewRoom !== "boolean") return NextResponse.json({ error: "New room flag must be a boolean." }, { status: 400 });
  await dbConnect();
  if (status === "active" && await HousekeepingTask.exists({ roomId: id, status: { $in: ["needs_cleaning", "in_progress", "maintenance"] } })) return NextResponse.json({ error: "Complete all open housekeeping tasks before making this room available." }, { status: 409 });

  const updateFields: any = {};
  if (status) updateFields.status = status;
  if (isFeatured !== undefined) updateFields.isFeatured = isFeatured;
  if (isNewRoom !== undefined) updateFields.isNewRoom = isNewRoom; // ✅ renamed

  try {
    if (!Object.keys(updateFields).length) return NextResponse.json({ error: "No changes supplied." }, { status: 400 });
    const room = await Room.findByIdAndUpdate(id, { $set: updateFields }, { new: true, runValidators: true });
    if (!room) return NextResponse.json({ error: "Room not found." }, { status: 404 });
    const actor = await getServerSession(authOptions);
    await AdminAuditLog.create({ actorId: actor?.user?.id || "unknown", action: "room.updated", entityType: "room", entityId: id, summary: "Room status or presentation flags updated", metadata: updateFields });
    return NextResponse.json(room, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 400 });
  }
}