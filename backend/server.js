const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

const authRoutes = require('./auth');
app.use('/auth', authRoutes);

const expenseRoutes = require('./expenses');
app.use('/expenses', expenseRoutes);

const incomeRoutes = require("./income");
app.use("/income", incomeRoutes);

const budgetRoutes = require("./budget");
app.use("/budget", budgetRoutes);

const transactionRoutes = require("./transactions");
app.use("/transactions", transactionRoutes);



app.get("/test-db", (req, res) => {
  db.query("SELECT 1", (err, results) => {
    if (err) {
        return res.status(500).send("DB Connection Failed");
    }
    res.send("DB Connection Successful");
  });
});



app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});