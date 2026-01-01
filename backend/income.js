const express = require("express");
const db = require("./db");

const router = express.Router();

router.post("/add", (req, res) => {
  const { user_id, amount, source, frequency, income_date } = req.body;

  if (!user_id || !amount || !source) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  const sql = `
    INSERT INTO income (user_id, amount, source, frequency, income_date)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [user_id, amount, source, frequency, income_date], (err) => {
    if (err) {
      return res.status(500).json({ message: "Failed to add income" });
    }
    res.json({ message: "Income added successfully 💰" });
  });
});

router.get("/:userId", (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT * FROM income
    WHERE user_id = ?
    ORDER BY income_date DESC
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Failed to fetch income" });
    }
    res.json(results);
  });
});


module.exports = router;
