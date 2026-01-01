const express = require("express");
const db = require("./db");

const router = express.Router();

router.get("/:userId", (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT 
      id,
      amount,
      category,
      description,
      expense_date AS date,
      'expense' AS type
    FROM expenses
    WHERE user_id = ?

    UNION ALL

    SELECT 
      id,
      amount,
      source AS category,
      NULL AS description,
      income_date AS date,
      'income' AS type
    FROM income
    WHERE user_id = ?

    ORDER BY date DESC
  `;

  db.query(sql, [userId, userId], (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Failed to fetch transactions" });
    }
    res.json(results);
  });
});

module.exports = router;
