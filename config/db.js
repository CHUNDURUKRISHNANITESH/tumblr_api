const mongoose = require("mongoose");

let isConnected = false;

const connectDB = async () => {
  if (isConnected) {
    return;
  }

  await mongoose.connect(process.env.MONGO_URL);

  isConnected = true;

  console.log("✅ MongoDB Connected");
};

module.exports = connectDB;