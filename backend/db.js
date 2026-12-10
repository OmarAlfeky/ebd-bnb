import mongoose from "mongoose";
export async function connectDB() {
  console.log("Connecting to MongoDB...");
  await mongoose.connect(process.env.MONGODB_URI, { dbName: "ebd-bnb" });
  console.log("Connected to MongoDB");
}
