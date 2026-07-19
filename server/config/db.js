import mongoose from "mongoose";

const connectDB = async () => {
  try {
       console.log("URI:", JSON.stringify(process.env.MONGODB_URI));
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.log("❌ Database Connection Error:", error.message);
    process.exit(1);
  }
};

export default connectDB;