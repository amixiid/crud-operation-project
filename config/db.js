// import mongoose ORM for MongoDB
import mongoose from "mongoose";

// function connect DB
const connectDB = async () => {
  try {
    // connect using URI
    await mongoose.connect(process.env.MONGO_URI);

    // success message
    console.log("MongoDB Connected ✅");
  } catch (error) {
    // haddii error jiro
    console.error("DB Error ❌", error);

    // serverka jooji
    process.exit(1);
  }
};

export default connectDB;