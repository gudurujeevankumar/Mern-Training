const mongoose = require("mongoose");

let cachedPromise = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return mongoose.connection;

  if (!cachedPromise) {
    cachedPromise = mongoose
      .connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 5000,
      })
      .then((conn) => {
        console.log("DB connected successfully");
        return conn;
      })
      .catch((error) => {
        cachedPromise = null;
        console.log("Failed to connect DB");
        console.log(error);
        throw error;
      });
  }

  return cachedPromise;
};

module.exports = connectDB;
