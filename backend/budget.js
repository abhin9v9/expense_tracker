const express = require("express");
const db = require("./db");

const router = express.Router();

router.post("/set", (req, res) => {
  const { user_id, category, monthly_limit } = req.body;

  const sql = `
    INSERT INTO budgets (user_id, category, monthly_limit)
    VALUES (?, ?, ?)
    ON DUPLICATE KEY UPDATE monthly_limit = ?
  `;

  db.query(sql, [user_id, category, monthly_limit, monthly_limit], (err) => {
    if (err) {
      return res.status(500).json({ message: "Failed to set budget" });
    }
    res.json({ message: "Budget set successfully 🎯" });
  });
});

router.get("/summary/:userId", (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT 
      b.category,
      b.monthly_limit,
      IFNULL(SUM(e.amount), 0) AS spent
    FROM budgets b
    LEFT JOIN expenses e
      ON b.category = e.category
      AND e.user_id = b.user_id
    WHERE b.user_id = ?
    GROUP BY b.category, b.monthly_limit
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Failed to fetch summary" });
    }

    const summary = results.map(item => ({
      category: item.category,
      limit: item.monthly_limit,
      spent: item.spent,
      percentage: item.monthly_limit
        ? ((item.spent / item.monthly_limit) * 100).toFixed(2)
        : "0.00"
    }));

    res.json(summary);
  });
});



module.exports = router;
