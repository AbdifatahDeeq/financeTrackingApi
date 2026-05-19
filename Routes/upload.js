/**
 * @swagger
 * tags:
 *   name: Upload
 *   description: File upload APIs
 */

/**
 * @swagger
 * /upload/profile-picture:
 *   post:
 *     summary: Upload profile picture
 *     tags: [Upload]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: File uploaded
 */

import express from "express";
import { upload } from "../middleware/upload.js";
import { protect } from "../middleware/protect.js";
import { uploadFile } from "../controllers/uploadcontroller.js";

const uploadRoute = express.Router();

// POST /upload/profile-picture
uploadRoute.post(
  "/profile-picture",
  protect,
  upload.single("file"),
  uploadFile
);

// Test route
uploadRoute.get("/", (req, res) => {
  res.send("Upload route working");
});

export default uploadRoute;
