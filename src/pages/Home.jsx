import React, { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import PostCard from '../components/PostCard'

const Home = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [categories, setCategories] = useState([])

  useEffect(() => {
    loadPosts()
  }, [])

  const loadPosts = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error) {
      setPosts(data || [])
      const uniqueCategories = [...new Set(data.map(post => post.category).filter(Boolean))]
      setCategories(uniqueCategories)
    }
    setLoading(false)
  }

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !selectedCategory || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const categoryCount = posts.reduce((acc, post) => {
    acc[post.category] = (acc[post.category] || 0) + 1
    return acc
  }, {})

  return (
    <div className="container">
      <h1 className="text-center mt-4 mb-5">🏆 Blog de Esportes</h1>
      
      {/* Filtros */}
      <div className="d-flex gap-3 mb-4">
        <div style={{ flex: 1 }}>
          <input
            type="text"
            className="form-control"
            placeholder="Buscar por título ou autor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div style={{ flex: 1 }}>
          <select
            className="form-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">Todas categorias</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="alert alert-info mb-4">
        <strong>📊 Estatísticas:</strong> Total de posts: {posts.length} | 
        Exibindo: {filteredPosts.length} notícias
        {Object.entries(categoryCount).map(([cat, count]) => (
          <span key={cat} className="ms-3" style={{ marginLeft: '12px' }}>• {cat}: {count}</span>
        ))}
      </div>

      {/* Listagem de Posts */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner"></div>
          <p className="mt-2">Carregando posts...</p>
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="alert alert-warning text-center">
          Nenhum post encontrado
        </div>
      ) : (
        <div className="grid">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Home