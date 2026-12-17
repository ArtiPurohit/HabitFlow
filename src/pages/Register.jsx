import { useState } from 'react'

function Register({ onRegister, setCurrentPage }) {
  const [name, setName] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    onRegister(name)
  }

  return (
    <div className="register-container">

      <h1>HabitFlow 🌱</h1>
      <h2>Create Account</h2>
      <p>Start building better habits today!</p>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter your email"
          required
        />

        <input
          type="password"
          placeholder="Create password"
          required
        />

        <input
          type="password"
          placeholder="Confirm password"
          required
        />

        <button type="submit">Register</button>

      </form>

      <p>
        Already have an account?
        <button
          type="button"
          onClick={() => setCurrentPage('login')}
        >
          Login
        </button>
      </p>

    </div>
  )
}

export default Register