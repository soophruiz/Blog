// src/components/Navbar.jsx
import React from 'react'
import { useAuth } from '../contexts/AuthContext'

const Navbar = () => {
  const { user, signOut } = useAuth()

  const handleLogout = async () => {
    await signOut()
    window.location.href = '/'
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="/" className="navbar-brand">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2L22 7L12 12L2 7L12 2Z" />
            <path d="M2 17L12 22L22 17" />
            <path d="M2 12L12 17L22 12" />
          </svg>
          MatchPoint
        </a>
        <div className="navbar-links">
          <a href="/">Início</a>
          {user ? (
            <>
              <a href="/create">Novo Post</a>
              <button onClick={handleLogout} className="btn btn-danger">
                Sair
              </button>
            </>
          ) : (
            <>
              <a href="/login">Entrar</a>
              <a href="/register" className="btn btn-primary">Cadastrar</a>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar