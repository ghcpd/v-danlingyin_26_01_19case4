function TotalAmount({ total }) {
  return (
    <div className="total-section">
      <p className="total-label">Total Expenses</p>
      <p className="total-amount">${total.toFixed(2)}</p>
    </div>
  )
}

export default TotalAmount
