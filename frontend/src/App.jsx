
import React, { useEffect, useState } from 'react'

import Navbar from './Components/Navbar.jsx'
import TotalExpenses from './Components/TotalExpense.jsx'
import ExpenseForm from './Components/ExpenseForm.jsx'
import ExpenseList from './Components/ExpenseList.jsx'

import './App.css'

const API_URL = import.meta.env.VITE_API_URL || '/api/expenses'

function App() {

  const [expenses, setExpenses] = useState([])
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(false)

  // Get all expenses
  const fetchExpenses = async () => {
    try {
      setLoading(true)

      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error('Failed to fetch expenses')
      }

      const data = await response.json()

      setExpenses(data.expenses || [])

    } catch (error) {
      console.log('Fetch Error:', error.message)
      alert('Unable to fetch expenses')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchExpenses()
  }, [])

  // Add expense
  const handleAddExpense = async (expenseData) => {
    try {

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(expenseData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to add expense')
      }

      if (data.success) {
        alert('Expense added successfully!')
        await fetchExpenses()
      }

    } catch (error) {
      console.log('Add Error:', error.message)
      alert(error.message)
    }
  }

  // Delete expense
  const handleDeleteExpense = async (id) => {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this expense?'
    )

    if (!confirmDelete) return

    try {

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete expense')
      }

      alert('Expense deleted successfully!')

      await fetchExpenses()

    } catch (error) {
      console.log('Delete Error:', error.message)
      alert(error.message)
    }
  }

  //   total
  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  )

  return (
    <div className="app-shell">
      <Navbar />
      <main className="dashboard">
        <section className="welcome">
          <div>
            <p className="eyebrow">YOUR MONEY, IN FOCUS</p>
            <h1>Expense dashboard</h1>
            <p className="welcome-copy">Track your spending and make every dollar count.</p>
          </div>
          <span className="welcome-mark" aria-hidden="true">$</span>
        </section>

        <TotalExpenses total={total} count={expenses.length} />

        <section className="content-grid">
          <ExpenseForm onAddExpense={handleAddExpense} />
          <div className="panel list-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">YOUR ACTIVITY</p>
                <h2>Recent expenses</h2>
              </div>
              <span className="count-pill">{expenses.length} total</span>
            </div>
            {loading ? (
              <p className="list-message">Loading your expenses…</p>
            ) : (
              <ExpenseList
                expenses={expenses}
                onDeleteExpense={handleDeleteExpense}
                filter={filter}
                setFilter={setFilter}
              />
            )}
          </div>
        </section>
        <footer className="footer">Small steps make a big difference.</footer>
      </main>
    </div>
  )
}

export default App
