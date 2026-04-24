import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import CommentSection from '../components/CommentSection'
import { useAuth } from '../contexts/AuthContext'

const PostDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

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
    } else {
      setPost(data)
    }
    setLoading(false)
  }

  const formatDate = (date) => {
    if (!date) return 'Data não disponível'
    return new Date(date).toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getCategoryIcon = (category) => {
    const icons = {
      'Futebol': '⚽',
      'Basquete': '🏀',
      'Vôlei': '🏐',
      'Tênis': '🎾',
      'Natação': '🏊',
      'Atletismo': '🏃'
    }
    return icons[category] || '🏆'
  }

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner"></div>
        <p className="mt-2">Carregando post...</p>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="container text-center py-5">
        <div className="alert alert-danger">Post não encontrado</div>
        <a href="/" className="btn btn-primary">Voltar para home</a>
      </div>
    )
  }

  return (
    <div className="container" style={{ maxWidth: '900px' }}>
      <div className="card mt-4">
        {post.image_url ? (
          <img src={post.image_url} alt={post.title} style={{ width: '100%', maxHeight: '400px', objectFit: 'cover' }} />
        ) : (
          <div className="card-image-placeholder" style={{ height: '300px' }}>
            <span style={{ fontSize: '6rem' }}>{getCategoryIcon(post.category)}</span>
          </div>
        )}
        
        <div className="card-content">
          <div className="d-flex justify-content-between align-items-start mb-3">
            <span className="badge badge-info">{post.category || 'Geral'}</span>
            <small className="text-muted">{formatDate(post.created_at)}</small>
          </div>
          
          <h1 className="mb-4">{post.title}</h1>
          
          <div className="d-flex justify-content-between align-items-center mb-4 pb-3" style={{ borderBottom: '1px solid #eee' }}>
            <div>
              <strong>✍️ Por {post.author}</strong>
            </div>
            {user && (
              <a href={`/edit/${post.id}`} className="btn btn-warning">
                Editar postagem
              </a>
            )}
          </div>
          
          <div className="card-text" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
            {post.content.split('\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
          
          <CommentSection postId={post.id} />
        </div>
      </div>
    </div>
  )
}

export default PostDetail