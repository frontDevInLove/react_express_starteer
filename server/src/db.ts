import mongoose from "mongoose";

export async function connectDB() {
    const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/app_dev";
    if (!uri) throw new Error("MONGODB_URI env var is missing");
    await mongoose.connect(uri);
    console.log("✅ Mongo connected");
}
