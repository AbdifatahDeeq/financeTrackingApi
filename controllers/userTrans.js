// controllers/transactionController.js

import Transaction from "../models/userTranst.js";


// CREATE
export const createTransaction = async (req, res) => {
  const transaction = await Transaction.create({
    ...req.body,
    user: req.user._id,
  });

  res.status(201).json(transaction);
};

// GET ALL USER TRANSACTIONS
export const getTransactions = async (req, res) => {
  const data = await Transaction.findById({ user: req.user._id });

  res.json(data);
};
