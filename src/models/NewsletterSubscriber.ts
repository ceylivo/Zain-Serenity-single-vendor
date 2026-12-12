import mongoose, { Schema, Model, Document } from "mongoose";
export interface INewsletterSubscriber extends Document { email: string; status: "subscribed" | "unsubscribed"; source: string; subscribedAt: Date; }
const NewsletterSubscriberSchema = new Schema<INewsletterSubscriber>({
  email: { type: String, required: true, lowercase: true, trim: true, maxlength: 254 },
  status: { type: String, enum: ["subscribed", "unsubscribed"], default: "subscribed" },
  source: { type: String, default: "website", maxlength: 40 },
  subscribedAt: { type: Date, default: Date.now },
}, { timestamps: true });
NewsletterSubscriberSchema.index({ email: 1 }, { unique: true });
const NewsletterSubscriber: Model<INewsletterSubscriber> = mongoose.models.NewsletterSubscriber || mongoose.model<INewsletterSubscriber>("NewsletterSubscriber", NewsletterSubscriberSchema);
export default NewsletterSubscriber;
