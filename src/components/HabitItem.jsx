function HabitItem({ habit, toggleHabit, deleteHabit }) {
  return (
    <div className="habit-item">
      <span>
        {habit.name} {habit.completed ? '✓' : ''}
      </span>

      <div>
        <button
          className="complete-btn"
          onClick={() => toggleHabit(habit.id)}
        >
          {habit.completed ? 'Undo' : 'Complete'}
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteHabit(habit.id)}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default HabitItem