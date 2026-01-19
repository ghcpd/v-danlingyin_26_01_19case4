import { useState } from 'react'
import './App.css'

function App() {
  const [expenses, setExpenses] = useState([])
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')

  const handleAddExpense = (e) => {
    e.preventDefault()
    
    if (title.trim() && amount && !isNaN(amount)) {
      const newExpense = {
        id: Date.now(),
        title: title.trim(),
        amount: parseFloat(amount)
      }
      
      setExpenses([...expenses, newExpense])
      setTitle('')
      setAmount('')
    }
  }

  const totalExpense = expenses.reduce((sum, expense) => sum + expense.amount, 0)

  return (
    <div className="app">
      <h1>Personal Expense Tracker</h1>
      
      <form onSubmit={handleAddExpense} className="expense-form">
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter expense title"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="amount">Amount:</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            step="0.01"
            min="0"
            required
          />
        </div>
        
        <button type="submit">Add Expense</button>
      </form>

      <div className="total-section">
        <h2>Total Expense: ${totalExpense.toFixed(2)}</h2>
      </div>

      <div className="expense-list">
        <h2>Expense List</h2>
        {expenses.length === 0 ? (
          <p className="no-expenses">No expenses added yet</p>
        ) : (
          <ul>
            {expenses.map((expense) => (
              <li key={expense.id} className="expense-item">
                <span className="expense-title">{expense.title}</span>
                <span className="expense-amount">${expense.amount.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App
