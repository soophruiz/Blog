import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error } = await signIn(email, password)
    
    if (error) {
      setError(error.message || 'Email ou senha inválidos')
    } else {
      navigate('/')
    }
    setLoading(false)
  }

  return (
    <div className="container" style={{ maxWidth: '500px' }}>
      <div className="card mt-5">
        <div className="card-content p-4">
          <h1 className="text-center mb-4">🔐 Login</h1>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="form-group mb-4">
              <label className="form-label">Senha</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            {error && <div className="alert alert-danger">{error}</div>}
            
            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>
          
          <div className="text-center mt-4">
            <p>
              Não tem uma conta?{' '}
              <a href="/register" style={{ textDecoration: 'none' }}>
                Registrar
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login