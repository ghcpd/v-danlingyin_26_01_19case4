const app = document.querySelector("#app");

const state = {
  expenses: [],
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

const render = () => {
  const total = state.expenses.reduce((sum, item) => sum + item.amount, 0);

  const listMarkup = state.expenses
    .map(
      (item) => `
        <li class="expense-item" data-id="${item.id}">
          <div class="expense-title">${item.title}</div>
          <div class="expense-amount">${formatCurrency(item.amount)}</div>
        </li>
      `
    )
    .join("");

  app.innerHTML = `
    <div class="card">
      <div class="header">
        <h1 class="title">Personal Expense Tracker</h1>
        <span class="badge">In-memory · Single Page</span>
      </div>
      <div class="grid">
        <section class="panel">
          <h2>Add Expense</h2>
          <form id="expense-form">
            <div class="form-row">
              <label for="title">Title</label>
              <input id="title" name="title" type="text" placeholder="e.g. Coffee" required />
            </div>
            <div class="form-row">
              <label for="amount">Amount</label>
              <input id="amount" name="amount" type="number" step="0.01" min="0" placeholder="e.g. 4.50" required />
            </div>
            <button type="submit">Add Expense</button>
          </form>
        </section>
        <section class="panel">
          <h2>Summary</h2>
          <div class="total-box">
            <span>Total</span>
            <span class="total-amount">${formatCurrency(total)}</span>
          </div>
        </section>
      </div>
      <section class="panel" style="margin-top: 16px;">
        <h2>Expenses</h2>
        ${state.expenses.length === 0 ? "<p class=\"empty-state\">No expenses yet.</p>" : `<ul class="expenses">${listMarkup}</ul>`}
      </section>
    </div>
  `;

  const form = document.querySelector("#expense-form");
  const titleInput = document.querySelector("#title");
  const amountInput = document.querySelector("#amount");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = titleInput.value.trim();
    const amount = Number.parseFloat(amountInput.value);

    if (!title || Number.isNaN(amount)) {
      return;
    }

    // Keep everything in memory; re-render for immediate feedback
    state.expenses.push({
      id: crypto.randomUUID(),
      title,
      amount,
    });

    titleInput.value = "";
    amountInput.value = "";
    titleInput.focus();

    render();
  });
};

render();
