import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/dbConnect";
import AdminAuditLog from "@/models/AdminAuditLog";
import User from "@/models/User";
export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { searchParams } = new URL(request.url);
  const pageValue = Number(searchParams.get("page") || 1), limitValue = Number(searchParams.get("limit") || 30);
  const page = Number.isSafeInteger(pageValue) && pageValue > 0 ? pageValue : 1;
  const limit = Number.isSafeInteger(limitValue) && limitValue > 0 ? Math.min(limitValue, 100) : 30;
  await dbConnect();
  const [logs, total] = await Promise.all([AdminAuditLog.find({}).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(), AdminAuditLog.countDocuments()]);
  const actorIds = [...new Set(logs.map((log) => log.actorId))];
  const actors = await User.find({ _id: { $in: actorIds } }).select("name email").lean();
  const actorMap = new Map(actors.map((actor) => [actor._id.toString(), { name: actor.name, email: actor.email }]));
  return NextResponse.json({ logs: logs.map((log) => ({ ...log, actor: actorMap.get(log.actorId) || null })), pagination: { page, limit, total, pages: Math.ceil(total / limit) } }, { headers: { "Cache-Control": "private, no-store" } });
}
