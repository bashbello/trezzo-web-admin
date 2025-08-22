import React, { createContext, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

import { api } from '@/lib/api'
import { storage } from '@/lib/storage'

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: string
  permissions: string[]
  status: string
  lastLoginAt?: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  refreshToken: () => Promise<void>
  updateUser: (userData: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: React.ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()

  const isAuthenticated = !!user

  useEffect(() => {
    initializeAuth()
  }, [])

  const initializeAuth = async () => {
    try {
      const token = storage.getToken()
      if (token) {
        // Verify token and get user data
        const userData = await api.auth.getProfile()
        setUser(userData)
      }
    } catch (error) {
      console.error('Auth initialization error:', error)
      storage.clearToken()
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true)
      const response = await api.auth.login({ email, password })
      
      // Store tokens
      storage.setToken(response.tokens.accessToken)
      storage.setRefreshToken(response.tokens.refreshToken)
      
      // Set user data
      setUser(response.user)
      
      toast.success('Login successful!')
      navigate('/dashboard')
    } catch (error: any) {
      console.error('Login error:', error)
      toast.error(error.message || 'Login failed')
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    try {
      // Call logout API
      api.auth.logout()
    } catch (error) {
      console.error('Logout API error:', error)
    } finally {
      // Clear local state
      setUser(null)
      storage.clearToken()
      storage.clearRefreshToken()
      
      toast.success('Logged out successfully')
      navigate('/login')
    }
  }

  const refreshToken = async () => {
    try {
      const refreshToken = storage.getRefreshToken()
      if (!refreshToken) {
        throw new Error('No refresh token available')
      }

      const response = await api.auth.refresh({ refreshToken })
      
      // Update tokens
      storage.setToken(response.tokens.accessToken)
      storage.setRefreshToken(response.tokens.refreshToken)
      
      // Update user data if provided
      if (response.user) {
        setUser(response.user)
      }
    } catch (error) {
      console.error('Token refresh error:', error)
      logout()
      throw error
    }
  }

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...userData })
    }
  }

  const value: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    refreshToken,
    updateUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
