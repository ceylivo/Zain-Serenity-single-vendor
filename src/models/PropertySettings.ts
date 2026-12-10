import mongoose, { Schema, Model, Document } from "mongoose";

export type AddOnPricingType = "per_booking" | "per_night" | "per_guest_per_night";
export interface IPropertyAddOn {
  id: string; name: string; description: string; price: number;
  pricingType: AddOnPricingType; active: boolean;
}
export interface IPropertySettings extends Document {
  key: string; taxRate: number; currency: string; checkInTime: string; checkOutTime: string;
  arrivalInstructions: string; cancellationPolicy: string; addOns: IPropertyAddOn[]; updatedAt: Date;
}
const AddOnSchema = new Schema<IPropertyAddOn>({
  id: { type: String, required: true },
  name: { type: String, required: true, maxlength: 80 },
  description: { type: String, default: "", maxlength: 240 },
  price: { type: Number, required: true, min: 0 },
  pricingType: { type: String, enum: ["per_booking", "per_night", "per_guest_per_night"], default: "per_booking" },
  active: { type: Boolean, default: true },
}, { _id: false });
const PropertySettingsSchema = new Schema<IPropertySettings>({
  key: { type: String, default: "default", unique: true, immutable: true },
  taxRate: { type: Number, min: 0, max: 100, default: 10 },
  currency: { type: String, uppercase: true, minlength: 3, maxlength: 3, default: "USD" },
  checkInTime: { type: String, default: "15:00", match: /^([01]\d|2[0-3]):[0-5]\d$/ },
  checkOutTime: { type: String, default: "11:00", match: /^([01]\d|2[0-3]):[0-5]\d$/ },
  arrivalInstructions: { type: String, default: "", maxlength: 2000 },
  cancellationPolicy: { type: String, default: "Free cancellation up to 48 hours before check-in.", maxlength: 1000 },
  addOns: { type: [AddOnSchema], default: [] },
}, { timestamps: true });
const PropertySettings: Model<IPropertySettings> = mongoose.models.PropertySettings || mongoose.model<IPropertySettings>("PropertySettings", PropertySettingsSchema);
export default PropertySettings;
