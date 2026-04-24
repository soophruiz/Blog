import React, { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

const CommentSection = ({ postId }) => {
  const [comments, setComments] = useState([])
  const [author, setAuthor] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { user } = useAuth()

  useEffect(() => {
    loadComments()
  }, [postId])

  const loadComments = async () => {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('post_id', postId)
      .order('created_at', { ascending: true })

    if (!error) setComments(data || [])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (!author.trim() || !message.trim()) {
      setError('Preencha todos os campos')
      setLoading(false)
      return
    }

    const { error } = await supabase
      .from('comments')
      .insert([{ post_id: postId, author: author.trim(), message: message.trim() }])

    if (error) {
      setError('Erro ao enviar comentário')
    } else {
      setAuthor('')
      setMessage('')
      loadComments()
    }
    setLoading(false)
  }

  const handleDelete = async (commentId) => {
    if (window.confirm('Tem certeza que deseja excluir este comentário?')) {
      const { error } = await supabase.from('comments').delete().eq('id', commentId)
      if (!error) loadComments()
    }
  }

  const formatDate = (date) => {
    if (!date) return 'Data não disponível'
    return new Date(date).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="mt-5">
      <h3 className="mb-4">Comentários ({comments.length})</h3>

      <div className="card p-4 mb-4">
        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label className="form-label">Seu nome</label>
            <input
              type="text"
              className="form-control"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              disabled={loading}
              placeholder="Digite seu nome"
            />
          </div>

          <div className="form-group mb-3">
            <label className="form-label">Comentário</label>
            <textarea
              className="form-control"
              rows="3"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={loading}
              placeholder="Digite seu comentário"
            />
          </div>

          {error && <div className="alert alert-danger">{error}</div>}

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Enviando...' : 'Enviar comentário'}
          </button>
        </form>
      </div>

      {comments.length === 0 ? (
        <div className="alert alert-info">Seja o primeiro a comentar!</div>
      ) : (
        comments.map((comment) => (
          <div key={comment.id} className="comment-item">
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <strong>{comment.author}</strong>
                <small className="text-muted ml-2" style={{ marginLeft: '8px' }}>
                  {formatDate(comment.created_at)}
                </small>
              </div>
              {user && (
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(comment.id)}
                >
                  Excluir
                </button>
              )}
            </div>
            <p className="mt-2 mb-0">{comment.message}</p>
          </div>
        ))
      )}
    </div>
  )
}

export default CommentSection