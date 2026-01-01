const express = require("express");
const db = require("./db");

const router = express.Router();

router.post("/add", (req, res) => {
  const { user_id, amount, category, description, expense_date } = req.body;

  if (!user_id || !amount || !category) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  const sql = `
    INSERT INTO expenses (user_id, amount, category, description, expense_date)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [user_id, amount, category, description, expense_date], (err) => {
    if (err) {
      return res.status(500).json({ message: "Failed to add expense" });
    }
    res.json({ message: "Expense added successfully 💸" });
  });
});

router.get("/:userId", (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT * FROM expenses
    WHERE user_id = ?
    ORDER BY expense_date DESC
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Failed to fetch expenses" });
    }
    res.json(results);
  });
});

router.delete("/delete/:id", (req, res) => {
  const expenseId = req.params.id;

  const sql = "DELETE FROM expenses WHERE id = ?";

  db.query(sql, [expenseId], (err) => {
    if (err) {
      return res.status(500).json({ message: "Delete failed" });
    }
    res.json({ message: "Expense deleted 🗑️" });
  });
});


module.exports = router;
