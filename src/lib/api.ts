import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import { storage } from './storage'

// API base configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1'
const API_TIMEOUT = parseInt(import.meta.env.VITE_API_TIMEOUT || '30000')

// Create axios instance
const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = storage.getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle token refresh
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response
  },
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const refreshToken = storage.getRefreshToken()
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refreshToken,
          })

          const { accessToken } = response.data.data.tokens
          storage.setToken(accessToken)

          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${accessToken}`
          return axiosInstance(originalRequest)
        }
      } catch (refreshError) {
        // Refresh failed, redirect to login
        storage.clearToken()
        storage.clearRefreshToken()
        window.location.href = '/login'
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

// API response wrapper
interface ApiResponse<T = any> {
  success: boolean
  message: string
  data: T
  code?: string
}

// Generic API client
class ApiClient {
  private client: AxiosInstance

  constructor(client: AxiosInstance) {
    this.client = client
  }

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.get<ApiResponse<T>>(url, config)
    return response.data
  }

  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.post<ApiResponse<T>>(url, data, config)
    return response.data
  }

  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.put<ApiResponse<T>>(url, data, config)
    return response.data
  }

  async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.patch<ApiResponse<T>>(url, data, config)
    return response.data
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.delete<ApiResponse<T>>(url, config)
    return response.data
  }
}

// Create API client instance
const apiClient = new ApiClient(axiosInstance)

// Auth API
export const authApi = {
  login: (credentials: { email: string; password: string }) =>
    apiClient.post('/auth/login', credentials),
  
  logout: () => apiClient.post('/auth/logout'),
  
  refresh: (data: { refreshToken: string }) =>
    apiClient.post('/auth/refresh', data),
  
  getProfile: () => apiClient.get('/auth/profile'),
  
  updateProfile: (data: any) => apiClient.put('/auth/profile', data),
}

// Users API
export const usersApi = {
  getUsers: (params?: any) => apiClient.get('/admin/users', { params }),
  
  getUser: (id: string) => apiClient.get(`/admin/users/${id}`),
  
  updateUserStatus: (id: string, data: { status: string; reason?: string }) =>
    apiClient.patch(`/admin/users/${id}/status`, data),
  
  createUser: (data: any) => apiClient.post('/admin/users', data),
  
  updateUser: (id: string, data: any) => apiClient.put(`/admin/users/${id}`, data),
  
  deleteUser: (id: string) => apiClient.delete(`/admin/users/${id}`),
}

// KYC API
export const kycApi = {
  getKycSubmissions: (params?: any) => apiClient.get('/admin/kyc', { params }),
  
  getKycSubmission: (id: string) => apiClient.get(`/admin/kyc/${id}`),
  
  approveKyc: (id: string, data?: any) => apiClient.post(`/admin/kyc/${id}/approve`, data),
  
  rejectKyc: (id: string, data: { reason: string }) => apiClient.post(`/admin/kyc/${id}/reject`, data),
  
  requestKyc: (id: string, data: { documents: string[] }) => apiClient.post(`/admin/kyc/${id}/request`, data),
}

// Savings API
export const savingsApi = {
  getTemplates: (params?: any) => apiClient.get('/admin/savings/templates', { params }),
  
  createTemplate: (data: any) => apiClient.post('/admin/savings/templates', data),
  
  updateTemplate: (id: string, data: any) => apiClient.put(`/admin/savings/templates/${id}`, data),
  
  deleteTemplate: (id: string) => apiClient.delete(`/admin/savings/templates/${id}`),
  
  getSavingsPlans: (params?: any) => apiClient.get('/admin/savings/plans', { params }),
  
  getSavingsPlan: (id: string) => apiClient.get(`/admin/savings/plans/${id}`),
}

// Investment API
export const investmentApi = {
  getProducts: (params?: any) => apiClient.get('/admin/investments/products', { params }),
  
  getProduct: (id: string) => apiClient.get(`/admin/investments/products/${id}`),
  
  createProduct: (data: any) => apiClient.post('/admin/investments/products', data),
  
  updateProduct: (id: string, data: any) => apiClient.patch(`/admin/investments/products/${id}`, data),
  
  deleteProduct: (id: string) => apiClient.delete(`/admin/investments/products/${id}`),
  
  getPositions: (params?: any) => apiClient.get('/admin/investments/positions', { params }),
  
  getPosition: (id: string) => apiClient.get(`/admin/investments/positions/${id}`),
}

// Transactions API
export const transactionsApi = {
  getTransactions: (params?: any) => apiClient.get('/admin/transactions', { params }),
  
  getTransaction: (id: string) => apiClient.get(`/admin/transactions/${id}`),
  
  approveTransaction: (id: string, data?: any) => apiClient.post(`/admin/transactions/${id}/approve`, data),
  
  rejectTransaction: (id: string, data: { reason: string }) => apiClient.post(`/admin/transactions/${id}/reject`, data),
  
  refundTransaction: (id: string, data: { amount: number; reason: string }) => apiClient.post(`/admin/transactions/${id}/refund`, data),
  
  getStatistics: (params?: any) => apiClient.get('/admin/transactions/statistics', { params }),
}

// Reports API
export const reportsApi = {
  getKpis: (params?: any) => apiClient.get('/admin/reports/kpis', { params }),
  
  getUserReports: (params?: any) => apiClient.get('/admin/reports/users', { params }),
  
  getTransactionReports: (params?: any) => apiClient.get('/admin/reports/transactions', { params }),
  
  getSavingsReports: (params?: any) => apiClient.get('/admin/reports/savings', { params }),
  
  getInvestmentReports: (params?: any) => apiClient.get('/admin/reports/investments', { params }),
  
  getKycReports: (params?: any) => apiClient.get('/admin/reports/kyc', { params }),
  
  exportReport: (type: string, params?: any) => apiClient.get(`/admin/reports/${type}/export`, { params }),
}

// Settings API
export const settingsApi = {
  getSettings: () => apiClient.get('/admin/settings'),
  
  updateSettings: (data: any) => apiClient.put('/admin/settings', data),
  
  getRoles: () => apiClient.get('/admin/roles'),
  
  createRole: (data: any) => apiClient.post('/admin/roles', data),
  
  updateRole: (id: string, data: any) => apiClient.put(`/admin/roles/${id}`, data),
  
  deleteRole: (id: string) => apiClient.delete(`/admin/roles/${id}`),
}

// Export all APIs
export const api = {
  auth: authApi,
  users: usersApi,
  kyc: kycApi,
  savings: savingsApi,
  investment: investmentApi,
  transactions: transactionsApi,
  reports: reportsApi,
  settings: settingsApi,
}

export default api
