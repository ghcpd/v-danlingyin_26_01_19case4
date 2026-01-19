import { useState } from 'react'

function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!title.trim() || !amount) {
      return
    }

    onAddExpense({
      title: title.trim(),
      amount: parseFloat(amount)
    })

    setTitle('')
    setAmount('')
  }

  const isFormValid = title.trim() && amount && parseFloat(amount) > 0

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter expense title"
        />
      </div>
      <div className="form-group">
        <label htmlFor="amount">Amount</label>
        <input
          type="number"
          id="amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          min="0"
          step="0.01"
        />
      </div>
      <button type="submit" className="submit-btn" disabled={!isFormValid}>
        Add Expense
      </button>
    </form>
  )
}

export default ExpenseForm
