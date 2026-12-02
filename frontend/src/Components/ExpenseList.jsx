
const ExpenseList = ({ expenses, onDeleteExpense, filter, setFilter }) => {

  const filteredExpenses = filter === 'All'
    ? expenses
    : expenses.filter((expense) => expense.category === filter)

  return (
    <div className="expense-list-content">
      <div className="list-header">
        <span className="filter-label">Filter</span>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          aria-label="Filter expenses by category"
        >
          <option value="All">All Categories</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Others">Others</option>
        </select>
      </div>

      {filteredExpenses.length > 0 ? (
        <ul className="expense-list">
          {filteredExpenses.map((expense) => (
            <li className="expense-item" key={expense._id}>
              <span className={`category-icon category-${expense.category.toLowerCase()}`} aria-hidden="true">
                {expense.category === 'Food' ? '◉' : expense.category === 'Travel' ? '↗' : expense.category === 'Shopping' ? '◇' : '✦'}
              </span>
              <div className="expense-description">
                <h3>{expense.title}</h3>
                <p>
                  {expense.category}
                  {expense.createdAt && (
                    <> <span aria-hidden="true">·</span> {new Date(expense.createdAt).toLocaleDateString()}</>
                  )}
                </p>
              </div>
              <strong className="expense-amount">₹{Number(expense.amount).toFixed(2)}</strong>
              <button
                className="delete-button"
                type="button"
                onClick={() => onDeleteExpense(expense._id)}
                aria-label={`Delete ${expense.title}`}
                title="Delete expense"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">↗</span>
          <h3>No expenses found</h3>
          <p>Try another category or add a new expense.</p>
        </div>
      )}
    </div>
  )
}

export default ExpenseList
