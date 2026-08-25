import mongoose from "mongoose";
export const uri = process.env.NEXT_PUBLIC_MONGODB_URL;

if (!uri) throw new Error(" Input Database setting  ");

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export async function connectedToDatabase() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      dbName: "shop",
    };

    cached.promise = mongoose.connect(uri, opts).then((mongoose) => mongoose);
  }

  try {
    cached.conn = await cached.promise;
    console.log(" connecting to MongoDB ");
  } catch (error) {
    cached.promise = null;
    console.error("❌ connecting error  :", error);
    throw error;
  }

  return cached.conn;
}
