import { useState } from 'react'

function Login({ onLogin, setCurrentPage }) {
  const [email, setEmail] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    onLogin(email)
  }

  return (
    <div className="login-container">

      <h1>HabitFlow 🌱</h1>
      <h2>Welcome Back!</h2>
      <p>Build better habits, one day at a time.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter your password"
          required
        />

        <button type="submit">Login</button>
      </form>

      <p>
        Don't have an account?
        <button
          type="button"
          onClick={() => setCurrentPage('register')}
        >
          Register
        </button>
      </p>

    </div>
  )
}

export default Login