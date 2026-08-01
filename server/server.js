import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import routes from "./routes/routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";


dotenv.config();
connectDB();



const app = express();

app.use(
  cors({
    origin:
      process.env.NODE_ENV === "production"
        ? process.env.FRONTEND_URL
        : "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());  

app.use("/api/v1/user", routes);

app.get("/", (req, res) => {
  res.send("Job Portal API is Running ");
});

const PORT = process.envPORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 