import mongoose, { Connection } from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable in your .env file.",
  );
}

/**
 * Shape of the cached connection object stored on the global object.
 * We cache both the active connection and the pending promise to avoid
 * spawning multiple simultaneous connection attempts in development,
 * where Next.js hot-reloads modules frequently.
 */
interface MongooseCache {
  conn: Connection | null;
  promise: Promise<Connection> | null;
}

/**
 * Extend the NodeJS global type so TypeScript knows about our custom
 * `mongoose` property without having to use `any`.
 */
declare global {
  // eslint-disable-next-line no-var
  var mongoose: MongooseCache | undefined;
}

// Re-use the cached connection across hot-reloads in development.
// In production, each serverless function instance has its own module scope,
// but the cache still prevents duplicate connections within a single instance.
const cached: MongooseCache = global.mongoose ?? { conn: null, promise: null };

// Persist the cache on the global object so it survives hot-reloads.
if (!global.mongoose) {
  global.mongoose = cached;
}

/**
 * Connects to MongoDB using Mongoose and returns the active connection.
 * Subsequent calls reuse the cached connection/promise instead of opening
 * a new one, which is critical for Next.js API routes and Server Actions
 * that run in a shared Node.js process during development.
 */
async function connectToDatabase(): Promise<Connection> {
  // Return the existing connection immediately if one is already open.
  if (cached.conn) {
    return cached.conn;
  }

  // If no connection attempt is in progress, start one now.
  if (!cached.promise) {
    const options: mongoose.ConnectOptions = {
      // Buffers commands in memory until the connection is established,
      // so callers don't need to wait for the connection before querying.
      bufferCommands: false,
    };

    cached.promise = mongoose
      .connect(MONGODB_URI!, options)
      .then((m) => m.connection);
  }

  // Await the in-flight promise (whether we just created it or not).
  cached.conn = await cached.promise;
  return cached.conn;
}

export default connectToDatabase;
