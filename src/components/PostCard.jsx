import React from 'react'

const PostCard = ({ post }) => {
  const formatDate = (date) => {
    if (!date) return 'Data não disponível'
    return new Date(date).toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getCategoryIcon = (category) => {
    const icons = {
      'Futebol': '⚽',
      'Basquete': '🏀',
      'Vôlei': '🏐',
      'Tênis': '🎾',
      'Natação': '🏊',
      'Atletismo': '🏃',
      'Outros': '🏆'
    }
    return icons[category] || '🏆'
  }

  return (
    <div className="card">
      {post.image_url ? (
        <img src={post.image_url} alt={post.title} className="card-image" />
      ) : (
        <div className="card-image-placeholder">
          {getCategoryIcon(post.category)}
        </div>
      )}
      <div className="card-content">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="badge badge-info">{post.category || 'Geral'}</span>
          <small className="text-muted">{formatDate(post.created_at)}</small>
        </div>
        <h3 className="card-title">{post.title}</h3>
        <p className="card-text">{post.content.substring(0, 120)}...</p>
      </div>
      <div className="card-footer">
        <small className="text-muted">Por {post.author}</small>
        <a href={`/post/${post.id}`} className="btn btn-primary">
          Ler mais →
        </a>
      </div>
    </div>
  )
}

export default PostCard