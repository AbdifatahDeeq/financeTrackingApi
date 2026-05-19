
import express from "express";
import { protect } from "../middleware/protect.js";
import { authorised } from "../middleware/autharised.js";

const adminRoute = express.Router();

// GET /admin
adminRoute.get("/", protect, authorised("admin"), (req, res) => {
  res.json({
    message: "Admin Dashboard",
  });
});

export default adminRoute;

