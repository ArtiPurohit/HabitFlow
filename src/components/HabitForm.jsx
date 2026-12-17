import { useState } from 'react'

function HabitForm({ addHabit }) {
  const [habitName, setHabitName] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (habitName.trim() === '') {
      return
    }

    addHabit(habitName)
    setHabitName('')
  }

  return (
    <form className="habit-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a new habit..."
        value={habitName}
        onChange={(event) => setHabitName(event.target.value)}
      />

      <button type="submit">Add Habit</button>
    </form>
  )
}

export default HabitForm