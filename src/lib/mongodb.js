import mongoose from "mongoose";

export default async function connectToDatabase() {
  // If already connected, do not connect again

  if (mongoose.connection.readyState >= 1) {
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "NextJsTrainingDB", // Ensures data goes to the correct database
    });
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
  }
}

/*
==================================================
PREVIOUS COMPLEX CODE (COMMENTED OUT AS REQUESTED)
==================================================

// MONGODB_URI will be read dynamically inside the connection function

// MONGODB_URI is now checked inside the connection function

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development. This prevents connections growing exponentially
 * during API Route usage.
 */
// let cached = global.mongoose;

// if (!cached) {
//   cached = global.mongoose = { conn: null, promise: null };
// }

// async function connectToDatabase() {
//   const MONGODB_URI = process.env.MONGODB_URI;

//   if (!MONGODB_URI) {
//     throw new Error(
//       "Please define the MONGODB_URI environment variable inside .env.local"
//     );
//   }

//   if (cached.conn) {
//     return cached.conn;
//   }

//   if (!cached.promise) {
//     const opts = {
//       bufferCommands: false,
//       dbName: "NextJsTrainingDB",
//     };

//     cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
//       console.log("MongoDB connected successfully");
//       return mongoose;
//     });
//   }

//   try {
//     cached.conn = await cached.promise;
//   } catch (e) {
//     cached.promise = null;
//     throw e;
//   }

//   return cached.conn;
// }

// export default connectToDatabase;
// */
