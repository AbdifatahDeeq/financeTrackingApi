/**
 * @swagger
 * tags:
 *   name: Transactions
 *   description: Transaction APIs
 */

/**
 * @swagger
 * /transactions:
 *   post:
 *     summary: Create transaction
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Created
 */

import express from "express";
import { protect } from "../middleware/protect.js";

import {
  createTransaction,
  getTransactions,
} from "../controllers/userTrans.js";

const transRoute = express.Router();

// POST /transactions
transRoute.post("/", protect, createTransaction);

// GET /transactions
transRoute.get("/",  getTransactions);

export default transRoute;
