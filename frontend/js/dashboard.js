const userId = localStorage.getItem("userId");

if (!userId) {
  window.location.href = "login.html";
}

async function addExpense() {
  const amount = document.getElementById("amount").value;
  const category = document.getElementById("category").value;
  const description = document.getElementById("description").value;
  const date = document.getElementById("date").value;

  await apiRequest("/expenses/add", "POST", {
    user_id: userId,
    amount,
    category,
    description,
    expense_date: date
  });

  fetchExpenses();
}

async function fetchExpenses() {
  const expenses = await apiRequest(`/expenses/${userId}`, "GET");

  const list = document.getElementById("expenseList");
  list.innerHTML = "";

  expenses.forEach(exp => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${exp.category} - ₹${exp.amount}
      <button onclick="deleteExpense(${exp.id})">❌</button>
    `;
    list.appendChild(li);
  });
}

fetchExpenses();

async function deleteExpense(id) {
  await apiRequest(`/expenses/delete/${id}`, "DELETE");
  fetchExpenses();
}

function logout() {
  localStorage.removeItem("userId");
  window.location.href = "login.html";
}

async function addIncome() {
  const amount = document.getElementById("incomeAmount").value;
  const source = document.getElementById("incomeSource").value;
  const frequency = document.getElementById("incomeFrequency").value;
  const date = document.getElementById("incomeDate").value;

  await apiRequest("/income/add", "POST", {
    user_id: userId,
    amount,
    source,
    frequency,
    income_date: date
  });

  alert("Income added 💰");
}

async function setBudget() {
  const category = document.getElementById("budgetCategory").value;
  const limit = document.getElementById("budgetLimit").value;

  await apiRequest("/budget/set", "POST", {
    user_id: userId,
    category,
    monthly_limit: limit
  });

  fetchBudgetSummary();
}

async function fetchBudgetSummary() {
  const summary = await apiRequest(`/budget/summary/${userId}`, "GET");
  const container = document.getElementById("budgetSummary");

  container.innerHTML = "";

  summary.forEach(item => {
    const div = document.createElement("div");

    const percent = Math.min(item.percentage, 100);

    div.innerHTML = `
      <strong>${item.category}</strong>
      <div class="progress-bar">
        <div class="progress" style="width:${percent}%"></div>
      </div>
      <small>₹${item.spent} / ₹${item.limit}</small>
    `;

    container.appendChild(div);
  });
}

fetchBudgetSummary();
