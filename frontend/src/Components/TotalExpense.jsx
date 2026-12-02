
const TotalExpenses = ({ total, count }) => {
  return (
    <section className="summary-container" aria-label="Expense summary">
      <article className="summary-card total-card">
        <div className="summary-copy">
          <p>Total expenses</p>
          <strong>₹{total.toFixed(2)}</strong>
          <span>Across all your transactions</span>
        </div>
        <div className="summary-chart" aria-hidden="true">
          <i /><i /><i /><i /><i /><i /><i />
        </div>
        <span className="summary-decoration" aria-hidden="true">₹</span>
      </article>
      <article className="summary-card transaction-card">
        <span className="transaction-icon" aria-hidden="true">↗</span>
        <p>Total transactions</p>
        <strong>{count}</strong>
        <span className="transaction-caption">
          {count === 1 ? 'expense recorded' : 'expenses recorded'}
        </span>
      </article>
    </section>
  )
}

export default TotalExpenses
