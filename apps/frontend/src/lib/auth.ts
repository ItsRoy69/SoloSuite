import { api } from './api'

export interface User {
  id: string
  name: string
  email: string
}

export interface LoginData {
  email: string
  password: string
}

export interface SignupData {
  name: string
  email: string
  password: string
}

export const authApi = {
  async login(data: LoginData) {
    const response = await api.post('/auth/login', data)
    return response.data
  },

  async signup(data: SignupData) {
    const response = await api.post('/auth/signup', data)
    return response.data
  },

  async getCurrentUser(): Promise<User | null> {
    try {
      const token = localStorage.getItem('auth_token')
      if (!token) return null
      
      const response = await api.get('/auth/me')
      return response.data.user
    } catch (error) {
      // Clear invalid token
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user')
      return null
    }
  }
}

export default authApi
