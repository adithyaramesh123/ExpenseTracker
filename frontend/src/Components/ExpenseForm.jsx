
import { useState } from 'react'

const ExpenseForm = ({ onAddExpense }) => {

  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!title.trim() || !amount || !category) {
      alert('Please fill all fields')
      return
    }

    if (Number(amount) <= 0) {
      alert('Amount must be greater than zero')
      return
    }

    onAddExpense({
      title: title.trim(),
      amount: Number(amount),
      category
    })

    setTitle('')
    setAmount('')
    setCategory('')
  }

  return (
    <section className="panel form-card">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">NEW TRANSACTION</p>
          <h2>Add an expense</h2>
        </div>
        <span className="heading-icon" aria-hidden="true">+</span>
      </div>
      <form className="expense-form" onSubmit={handleSubmit}>
        <label htmlFor="expense-title">What did you spend on?</label>
        <input
          id="expense-title"
          type="text"
          placeholder="e.g. Weekly groceries"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="expense-amount">Amount</label>
            <div className="amount-input">
              <span aria-hidden="true">₹</span>
              <input
                id="expense-amount"
                type="number"
                placeholder="0.00"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="expense-category">Category</label>
            <select
              id="expense-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select category</option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Others">Others</option>
            </select>
          </div>
        </div>
        <button type="submit" className="submit-button">
          Add expense <span aria-hidden="true">→</span>
        </button>
      </form>
    </section>
  )
}

export default ExpenseForm
