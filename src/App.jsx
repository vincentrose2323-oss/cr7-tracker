import { useState } from 'react'
import './App.css'

function App() {
  const [goals, setGoals] = useState([
    { id: 1, opponent: 'Portsmouth', date: '2007-01-17' },
    { id: 2, opponent: 'Porto', date: '2009-04-15' },
    { id: 3, opponent: 'Spain', date: '2018-06-15' },
  ])
  const [opponent, setOpponent] = useState('')

  function addGoal(e) {
    e.preventDefault()
    const trimmed = opponent.trim()
    if (!trimmed) return

    setGoals((prev) => [
      { id: Date.now(), opponent: trimmed, date: new Date().toISOString().slice(0, 10) },
      ...prev,
    ])
    setOpponent('')
  }

  return (
    <div className="app">
      <header>
        <p className="eyebrow">CR7 Goal Tracker</p>
        <h1>{goals.length}</h1>
        <p className="subtitle">career goals logged</p>
      </header>

      <form className="add-form" onSubmit={addGoal}>
        <input
          type="text"
          placeholder="Opponent (e.g. Barcelona)"
          value={opponent}
          onChange={(e) => setOpponent(e.target.value)}
        />
        <button type="submit">Add goal</button>
      </form>

      <ul className="goal-list">
        {goals.map((goal) => (
          <li key={goal.id}>
            <span className="opponent">{goal.opponent}</span>
            <span className="date">{goal.date}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
