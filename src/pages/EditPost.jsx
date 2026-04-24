import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const EditPost = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: '',
    author: '',
    image_url: ''
  })

  const categories = ['Futebol', 'Basquete', 'Vôlei', 'Tênis', 'Natação', 'Atletismo', 'Outros']

  useEffect(() => {
    loadPost()
  }, [id])

  const loadPost = async () => {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      navigate('/')
    } else if (data) {
      setFormData({
        title: data.title,
        content: data.content,
        category: data.category,
        author: data.author,
        image_url: data.image_url || ''
      })
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error } = await supabase
      .from('posts')
      .update({
        title: formData.title.trim(),
        content: formData.content.trim(),
        category: formData.category,
        author: formData.author.trim(),
        image_url: formData.image_url || null
      })
      .eq('id', id)

    if (error) {
      setError('Erro ao atualizar postagem: ' + error.message)
    } else {
      setSuccess('Postagem atualizada com sucesso!')
      setTimeout(() => navigate(`/post/${id}`), 1500)
    }
    setLoading(false)
  }

  const handleDelete = async () => {
    if (window.confirm('Tem certeza que deseja excluir esta postagem?')) {
      const { error } = await supabase.from('posts').delete().eq('id', id)
      if (error) {
        setError('Erro ao excluir postagem')
      } else {
        navigate('/')
      }
    }
  }

  return (
    <div className="container" style={{ maxWidth: '800px' }}>
      <h1 className="mt-4 mb-4">✏️ Editar Postagem</h1>
      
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
                disabled={loading}
              />
            </div>

            <div className="form-group mb-3">
              <label className="form-label">URL da Imagem</label>
              <input
                type="text"
                name="image_url"
                className="form-control"
                value={formData.image_url}
                onChange={handleChange}
                placeholder="https://exemplo.com/imagem.jpg"
                disabled={loading}
              />
              {formData.image_url && (
                <div className="mt-2">
                  <img src={formData.image_url} alt="Preview" style={{ height: '100px', objectFit: 'cover' }} />
                </div>
              )}
            </div>

            <div className="form-group mb-3">
              <label className="form-label">Conteúdo *</label>
              <textarea
                name="content"
                className="form-control"
                value={formData.content}
                onChange={handleChange}
                rows="10"
                disabled={loading}
              />
            </div>

            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Salvando...' : 'Salvar alterações'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate(`/post/${id}`)}>
                Cancelar
              </button>
              <button type="button" className="btn btn-danger" onClick={handleDelete} style={{ marginLeft: 'auto' }}>
                Excluir postagem
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default EditPost