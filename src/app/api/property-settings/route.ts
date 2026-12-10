import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import PropertySettings from "@/models/PropertySettings";

export const dynamic = "force-dynamic";
const defaults = {
  taxRate: 10, currency: "USD", checkInTime: "15:00", checkOutTime: "11:00",
  arrivalInstructions: "", cancellationPolicy: "Free cancellation up to 48 hours before check-in.", addOns: [],
};
export async function GET() {
  try {
    await dbConnect();
    const settings = await PropertySettings.findOne({ key: "default" }).select("-_id -key -__v").lean();
    return NextResponse.json({ ...defaults, ...(settings || {}) }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Property settings read failed:", error);
    return NextResponse.json(defaults, { headers: { "Cache-Control": "no-store" } });
  }
}
