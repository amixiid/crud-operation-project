// import express framework si aan API u dhisno
import express from "express";

// import dotenv si aan .env variables u isticmaalno
import dotenv from "dotenv";

// import database connection function
import connectDB from "./config/db.js";

// import routes kala duwan
import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
import userRoutes from "./routes/userRoutes.js";


// load environment variables (.env)
dotenv.config();

// connect database marka serverka bilaabmo
connectDB();

// samee app express
const app = express();

// middleware → wuxuu akhriyaa JSON request body
app.use(express.json());

// route kasta ku xiro endpoint
app.use("/api/auth", authRoutes);      // login & register
app.use("/api/posts", postRoutes);     // posts CRUD
app.use("/api/comments", commentRoutes); // comments CRUD
app.use("/api/users", userRoutes);     // users CRUD (admin only)

// start server port 5000
app.listen(5000, () => {
  console.log("Server running 🚀");
});