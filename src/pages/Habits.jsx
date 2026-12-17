import HabitForm from '../components/HabitForm'
import HabitList from '../components/HabitList'

function Habits({ habits, addHabit, toggleHabit, deleteHabit }) {
  return (
    <div className="habits-container">

      <h1>My Habits 🌱</h1>
      <p>Build consistency, one habit at a time.</p>

      <HabitForm addHabit={addHabit} />

      <HabitList
        habits={habits}
        toggleHabit={toggleHabit}
        deleteHabit={deleteHabit}
      />

    </div>
  )
}

export default Habits