const Transaction = require("../models/Transaction");
const mongoose = require("mongoose");

// Add
exports.addTransaction = async (req, res) => {
  const transaction = await Transaction.create({
    ...req.body,
    user: req.user.id,
  });
  res.status(201).json(transaction);
};

// Get with Search + Filter + Pagination
exports.getTransactions = async (req, res) => {
  const { search, category, min, max, page = 1, limit = 10 } = req.query;

  let query = { user: req.user.id };

  if (search) {
    query.$text = { $search: search };
  }

  if (category) {
    query.category = category;
  }

  if (min && max) {
    query.amount = { $gte: Number(min), $lte: Number(max) };
  }

  const transactions = await Transaction.find(query)
    .sort({ date: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  res.json(transactions);
};

// Update
exports.updateTransaction = async (req, res) => {
  const updated = await Transaction.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
};

// Delete
exports.deleteTransaction = async (req, res) => {
  await Transaction.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
};

// Dashboard Summary
exports.getDashboard = async (req, res) => {
  const userId = new mongoose.Types.ObjectId(req.user.id);

  const totalExpense = await Transaction.aggregate([
    { $match: { user: userId } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);

  const categoryBreakdown = await Transaction.aggregate([
    { $match: { user: userId } },
    { $group: { _id: "$category", total: { $sum: "$amount" } } },
  ]);

  const recentTransactions = await Transaction.find({ user: userId })
    .sort({ date: -1 })
    .limit(5);

  res.json({
    totalExpense,
    categoryBreakdown,
    recentTransactions,
  });
};
