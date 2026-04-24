import React, { createContext, useState, useEffect, useContext } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext({})

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('blog_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const signUp = async (name, email, password) => {
    try {
      const { data: existingUser } = await supabase
        .from('users')
        .select('email')
        .eq('email', email)
        .single()

      if (existingUser) {
        return { error: { message: 'Email já cadastrado' } }
      }

      const password_hash = btoa(password)

      const { data, error } = await supabase
        .from('users')
        .insert([{ name, email, password_hash, role: 'user' }])
        .select()
        .single()

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }

  const signIn = async (email, password) => {
    try {
      const password_hash = btoa(password)

      const { data, error } = await supabase
        .from('users')
        .select('id, name, email, role, avatar_url, bio')
        .eq('email', email)
        .eq('password_hash', password_hash)
        .single()

      if (error || !data) {
        return { error: { message: 'Email ou senha inválidos' } }
      }

      localStorage.setItem('blog_user', JSON.stringify(data))
      setUser(data)
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }

  const signOut = async () => {
    localStorage.removeItem('blog_user')
    setUser(null)
    return { error: null }
  }

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}