
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

import userRoutes from "./Routes/userRoutes.js";
import transRoute from "./Routes/transRoute.js";
import adminRoute from "./Routes/adminRoute.js";
import uploadRoute from "./Routes/upload.js";


import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger.js";

const app = express();




dotenv.config();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(express.json());

// Routes
app.use("/auth", userRoutes);
app.use("/transactions", transRoute);
app.use("/admin", adminRoute);
app.use("/upload", uploadRoute);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(cors());

// 🔒 In production:
app.use(
  cors({
    origin: ["https://financeTrackingApi.com"],
  })
);
// Root Route
app.get("/", (req, res) => {
  res.send("API is running...");
});


// MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.log(err);
  });

// Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

