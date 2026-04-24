import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

const CreatePost = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: '',
    author: '',
    image_url: ''
  })

  const categories = ['Futebol', 'Basquete', 'Vôlei', 'Tênis', 'Natação', 'Atletismo', 'Outros']

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    if (!formData.title.trim() || !formData.content.trim() || !formData.category || !formData.author.trim()) {
      setError('Todos os campos são obrigatórios')
      setLoading(false)
      return
    }

    const { data, error } = await supabase
      .from('posts')
      .insert([{
        title: formData.title.trim(),
        content: formData.content.trim(),
        category: formData.category,
        author: formData.author.trim(),
        image_url: formData.image_url || null
      }])
      .select()

    if (error) {
      setError('Erro ao criar postagem: ' + error.message)
    } else {
      setSuccess('Postagem criada com sucesso!')
      setTimeout(() => navigate(`/post/${data[0].id}`), 1500)
    }
    setLoading(false)
  }

  return (
    <div className="container" style={{ maxWidth: '800px' }}>
      <h1 className="mt-4 mb-4">📝 Criar Nova Postagem</h1>
      
      <div className="card">
        <div className="card-content">
          <form onSubmit={handleSubmit}>
            <div className="form-group mb-3">
              <label className="form-label">Título *</label>
              <input
                type="text"
                name="title"
                className="form-control"
                value={formData.title}
                onChange={handleChange}
                placeholder="Digite o título da notícia"
                disabled={loading}
              />
            </div>

            <div className="form-group mb-3">
              <label className="form-label">Categoria *</label>
              <select
                name="category"
                className="form-select"
                value={formData.category}
                onChange={handleChange}
                disabled={loading}
              >
                <option value="">Selecione uma categoria</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group mb-3">
              <label className="form-label">Autor *</label>
              <input
                type="text"
                name="author"
                className="form-control"
                value={formData.author}
                onChange={handleChange}
                placeholder="Nome do autor"
                disabled={loading}
              />
            </div>

            <div className="form-group mb-3">
              <label className="form-label">URL da Imagem (opcional)</label>
              <input
                type="text"
                name="image_url"
                className="form-control"
                value={formData.image_url}
                onChange={handleChange}
                placeholder="https://exemplo.com/imagem.jpg"
                disabled={loading}
              />
            </div>

            <div className="form-group mb-3">
              <label className="form-label">Conteúdo *</label>
              <textarea
                name="content"
                className="form-control"
                value={formData.content}
                onChange={handleChange}
                rows="10"
                placeholder="Digite o conteúdo da matéria..."
                disabled={loading}
              />
            </div>

            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Salvando...' : 'Publicar'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreatePost