import mongoose from "mongoose";
if (!process.env.MONGODB_URI) throw new Error("Set MONGODB_URI before seeding demo content.");
await mongoose.connect(process.env.MONGODB_URI);
try {
  const rooms = mongoose.connection.collection("rooms");
  const settings = mongoose.connection.collection("propertysettings");
  const now = new Date();
  if (await rooms.countDocuments() === 0) {
    await rooms.insertMany([
      { name: "Ocean View Suite", description: "A bright coastal suite with a private balcony and uninterrupted ocean views.", price: 245, image: "/images/gallery/gallery-1.jpg", images: ["/images/gallery/gallery-1.jpg", "/images/gallery/gallery-2.jpg"], capacity: 2, amenities: ["WiFi", "Air Conditioning", "Ocean View", "King Bed"], status: "active", isFeatured: true, isNewRoom: true, rating: 4.9, roomType: "suite", bedType: "king", size: "48 sqm", discount: 10, createdAt: now, updatedAt: now },
      { name: "Garden Residence", description: "A calm garden-facing residence with generous living space for a relaxed stay.", price: 185, image: "/images/gallery/gallery-3.jpg", images: ["/images/gallery/gallery-3.jpg", "/images/gallery/gallery-4.jpg"], capacity: 3, amenities: ["WiFi", "Air Conditioning", "Garden View", "Queen Bed"], status: "active", isFeatured: true, isNewRoom: false, rating: 4.8, roomType: "residence", bedType: "queen", size: "42 sqm", discount: 0, createdAt: now, updatedAt: now },
      { name: "Coastal Family Room", description: "A comfortable family room designed for easy shared moments close to the shore.", price: 295, image: "/images/gallery/gallery-5.jpg", images: ["/images/gallery/gallery-5.jpg", "/images/gallery/gallery-6.jpg"], capacity: 4, amenities: ["WiFi", "Air Conditioning", "Balcony", "Two Queen Beds"], status: "active", isFeatured: false, isNewRoom: true, rating: 4.7, roomType: "family", bedType: "two queen", size: "56 sqm", discount: 5, createdAt: now, updatedAt: now }
    ]);
    process.stdout.write("Inserted three fictional sample rooms.\n");
  } else process.stdout.write("Rooms already exist; left existing property data untouched.\n");
  if (!(await settings.findOne({ key: "default" }))) {
    await settings.insertOne({ key: "default", propertyName: "Zain’s Serenity", tagline: "Where the ocean meets timeless elegance.", description: "A fictional coastal property used for demonstration.", heroTitle: "Aerial Awakening", heroDescription: "A sample coastal escape.", address: "Coastal Road, Crystal Cove, Grand Gaube, Mauritius", contactPhone: "+230 5 204 9191", contactEmail: "reservations@example.test", taxRate: 10, currency: "USD", timezone: "Indian/Mauritius", checkInTime: "15:00", checkOutTime: "11:00", arrivalInstructions: "", cancellationPolicy: "Sample policy. Replace before production.", addOns: [], createdAt: now, updatedAt: now });
    process.stdout.write("Inserted sample property settings.\n");
  }
} finally { await mongoose.disconnect(); }
