import { useState } from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Habits from './pages/Habits'
import Navbar from './components/Navbar'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('login')
  const [userName, setUserName] = useState('')

  const [habits, setHabits] = useState([])

  function handleLogin(email) {
    setUserName(email.split('@')[0])
    setCurrentPage('dashboard')
  }

  function handleRegister(name) {
    setUserName(name)
    setCurrentPage('dashboard')
  }

  function handleLogout() {
  setUserName('')
  setHabits([])
  setCurrentPage('login')
  }

  function addHabit(name) {
    const newHabit = {
      id: Date.now(),
      name: name,
      completed: false
    }

    setHabits([...habits, newHabit])
  }

  function toggleHabit(id) {
    setHabits(
      habits.map((habit) =>
        habit.id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      )
    )
  }

  function deleteHabit(id) {
    setHabits(habits.filter((habit) => habit.id !== id))
  }

  const completedHabits = habits.filter(
    (habit) => habit.completed
  ).length

  const progress = habits.length === 0
    ? 0
    : Math.round((completedHabits / habits.length) * 100)

  return (
    <div>
      {currentPage === 'login' && (
        <Login
          onLogin={handleLogin}
          setCurrentPage={setCurrentPage}
        />
      )}

      {currentPage === 'register' && (
        <Register
          onRegister={handleRegister}
          setCurrentPage={setCurrentPage}
        />
      )}

      {(currentPage === 'dashboard' || currentPage === 'habits') && (
        <>
          <Navbar
            setCurrentPage={setCurrentPage}
            handleLogout={handleLogout}
          />

          {currentPage === 'dashboard' && (
            <Dashboard
              userName={userName}
              totalHabits={habits.length}
              completedHabits={completedHabits}
              progress={progress}
              setCurrentPage={setCurrentPage}
            />
          )}

          {currentPage === 'habits' && (
            <Habits
              habits={habits}
              addHabit={addHabit}
              toggleHabit={toggleHabit}
              deleteHabit={deleteHabit}
            />
          )}
        </>
      )}
    </div>
  )
}

export default App