import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <main>
      <div className="home-page">
        <h1>Welcome to YT GenAI</h1>
        <p>Use the links below to login or register.</p>
        <div className="home-actions">
          <Link className="button primary-button" to="/login">
            Login
          </Link>
          <Link className="button secondary-button" to="/register">
            Register
          </Link>
        </div>
      </div>
    </main>
  )
}

export default Home
