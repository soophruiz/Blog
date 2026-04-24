import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Register = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signUp } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (password !== confirmPassword) {
      setError('As senhas não coincidem')
      setLoading(false)
      return
    }

    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres')
      setLoading(false)
      return
    }

    const { error } = await signUp(name, email, password)
    
    if (error) {
      setError(error.message || 'Erro ao criar conta')
    } else {
      alert('Conta criada com sucesso! Faça login para continuar.')
      navigate('/login')
    }
    setLoading(false)
  }

  return (
    <div className="container" style={{ maxWidth: '500px' }}>
      <div className="card mt-5">
        <div className="card-content p-4">
          <h1 className="text-center mb-4">📝 Registrar</h1>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group mb-3">
              <label className="form-label">Nome</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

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
            
            <div className="form-group mb-3">
              <label className="form-label">Senha</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="form-group mb-4">
              <label className="form-label">Confirmar Senha</label>
              <input
                type="password"
                className="form-control"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            
            {error && <div className="alert alert-danger">{error}</div>}
            
            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
              {loading ? 'Criando conta...' : 'Registrar'}
            </button>
          </form>
          
          <div className="text-center mt-4">
            <p>
              Já tem uma conta?{' '}
              <a href="/login" style={{ textDecoration: 'none' }}>
                Login
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register