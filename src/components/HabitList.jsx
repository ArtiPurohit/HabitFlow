import HabitItem from './HabitItem'

function HabitList({ habits, toggleHabit, deleteHabit }) {
  return (
    <div className="habit-list">
      {habits.length === 0 ? (
        <p>No habits yet. Add your first habit!</p>
      ) : (
        habits.map((habit) => (
          <HabitItem
            key={habit.id}
            habit={habit}
            toggleHabit={toggleHabit}
            deleteHabit={deleteHabit}
          />
        ))
      )}
    </div>
  )
}

export default HabitList