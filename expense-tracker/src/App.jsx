import { useState } from 'react'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import TotalAmount from './components/TotalAmount'

function App() {
  const [expenses, setExpenses] = useState([])

  const addExpense = (expense) => {
    setExpenses((prevExpenses) => [
      ...prevExpenses,
      { ...expense, id: Date.now() }
    ])
  }

  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0)

  return (
    <div className="app">
      <h1 className="app-title">Personal Expense Tracker</h1>
      <ExpenseForm onAddExpense={addExpense} />
      <TotalAmount total={totalAmount} />
      <ExpenseList expenses={expenses} />
    </div>
  )
}

export default App
