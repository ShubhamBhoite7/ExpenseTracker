const router = require("express").Router();
const auth = require("../middlewares/authMiddleware");
const {
  addTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
  getDashboard,
} = require("../controllers/transactionController");

router.post("/", auth, addTransaction);
router.get("/", auth, getTransactions);
router.put("/:id", auth, updateTransaction);
router.delete("/:id", auth, deleteTransaction);
router.get("/dashboard/summary", auth, getDashboard);

module.exports = router;
