import mongoose from "mongoose";

const cached = global as typeof globalThis & {
  mongooseConn?: typeof mongoose;
  mongoosePromise?: Promise<typeof mongoose>;
};

export async function connectMongo() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;
  if (cached.mongooseConn) return cached.mongooseConn;
  if (!cached.mongoosePromise) {
    cached.mongoosePromise = mongoose.connect(uri, {
      bufferCommands: false
    });
  }
  cached.mongooseConn = await cached.mongoosePromise;
  return cached.mongooseConn;
}
