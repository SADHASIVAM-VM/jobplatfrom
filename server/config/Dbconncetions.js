
const mongoose = require("mongoose");


const dbConnect = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ DB Connected with MongoDB...");
  } catch (error) {
    console.error("❌ DB Not Connected:", error.message);
    process.exit(1);
  }
};

module.exports = dbConnect;