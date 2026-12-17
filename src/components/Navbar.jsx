function Navbar({ setCurrentPage, handleLogout }) {
  return (
    <nav className="navbar">
      <h2>HabitFlow 🌱</h2>

      <div>
        <button onClick={() => setCurrentPage('dashboard')}>
          Dashboard
        </button>

        <button onClick={() => setCurrentPage('habits')}>
          My Habits
        </button>

        <button onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar