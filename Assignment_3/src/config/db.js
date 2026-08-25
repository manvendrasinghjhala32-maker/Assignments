const mongoose = require("mongoose");
const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
  try {
    const url = process.env.MONGODB_URI || "mongodb+srv://manvendrasinghjhala114_db_user:<db_password>@cluster0.rw19ynv.mongodb.net/?appName=Cluster0";

    await mongoose.connect(url);
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
