function ExpenseList({ expenses }) {
  return (
    <div className="expense-list">
      <h2 className="expense-list-title">Expenses</h2>
      {expenses.length === 0 ? (
        <p className="empty-message">No expenses added yet.</p>
      ) : (
        <ul className="expense-items">
          {expenses.map((expense) => (
            <li key={expense.id} className="expense-item">
              <span className="expense-title">{expense.title}</span>
              <span className="expense-amount">${expense.amount.toFixed(2)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ExpenseList
