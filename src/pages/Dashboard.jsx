function Dashboard({
  userName,
  totalHabits,
  completedHabits,
  progress,
  setCurrentPage
}) {
  return (
    <div className="dashboard-container">

      <h1>Welcome, {userName}! 🌱</h1>

      <p>Small steps every day lead to big changes.</p>

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h2>{totalHabits}</h2>
          <p>Total Habits</p>
        </div>

        <div className="dashboard-card">
          <h2>{completedHabits}</h2>
          <p>Completed Today</p>
        </div>

      </div>

      <div className="progress-section">
        <h3>Today's Progress</h3>

        <h2>{progress}%</h2>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p>
          {completedHabits} out of {totalHabits} habits completed
        </p>
      </div>

      <button
        className="start-btn"
        onClick={() => setCurrentPage('habits')}
      >
        Manage My Habits
      </button>

    </div>
  )
}

export default Dashboard