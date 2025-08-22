import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { ApiResponse, ErrorCodes } from '@trezzo/shared-lib/types';

// API base URL from environment variable
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1';

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Add request ID for tracking
    config.headers['X-Request-ID'] = crypto.randomUUID();

    // Add client version
    config.headers['X-Client-Version'] = import.meta.env.VITE_APP_VERSION || '1.0.0';

    // Add platform identifier
    config.headers['X-Platform'] = 'web';

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    // Handle successful responses
    return response;
  },
  (error) => {
    // Handle errors
    if (error.response) {
      const { status, data } = error.response;

      // Handle specific error cases
      switch (status) {
        case 401:
          // Unauthorized - redirect to login
          localStorage.removeItem('auth_token');
          window.location.href = '/login';
          break;
        case 403:
          // Forbidden - show access denied message
          console.error('Access denied');
          break;
        case 429:
          // Rate limited
          console.error('Rate limit exceeded. Please try again later.');
          break;
        case 500:
          // Server error
          console.error('Server error. Please try again later.');
          break;
        default:
          // Other errors
          console.error('An error occurred:', data?.message || 'Unknown error');
      }

      // Return standardized error response
      return Promise.reject({
        success: false,
        message: data?.message || 'An error occurred',
        code: data?.code || ErrorCodes.INTERNAL_ERROR,
        status,
        details: data?.details,
      });
    } else if (error.request) {
      // Network error
      console.error('Network error. Please check your connection.');
      return Promise.reject({
        success: false,
        message: 'Network error. Please check your connection.',
        code: ErrorCodes.SERVICE_UNAVAILABLE,
        status: 0,
      });
    } else {
      // Other error
      console.error('Request error:', error.message);
      return Promise.reject({
        success: false,
        message: error.message || 'Request failed',
        code: ErrorCodes.INTERNAL_ERROR,
        status: 0,
      });
    }
  }
);

// API methods
export const api = {
  // Auth endpoints
  auth: {
    login: (credentials: { email: string; password: string }) =>
      apiClient.post<ApiResponse>('/auth/login', credentials),
    
    register: (userData: {
      firstName: string;
      lastName: string;
      email: string;
      phoneNumber: string;
      password: string;
      confirmPassword: string;
    }) => apiClient.post<ApiResponse>('/auth/register', userData),
    
    refreshToken: (refreshToken: string) =>
      apiClient.post<ApiResponse>('/auth/refresh', { refreshToken }),
    
    logout: () => apiClient.post<ApiResponse>('/auth/logout'),
    
    forgotPassword: (email: string) =>
      apiClient.post<ApiResponse>('/auth/forgot-password', { email }),
    
    resetPassword: (token: string, newPassword: string) =>
      apiClient.post<ApiResponse>('/auth/reset-password', { token, newPassword }),
  },

  // User endpoints
  user: {
    getProfile: () => apiClient.get<ApiResponse>('/users/profile'),
    updateProfile: (data: any) => apiClient.put<ApiResponse>('/users/profile', data),
  },

  // Wallet endpoints
  wallet: {
    getWallet: () => apiClient.get<ApiResponse>('/wallet'),
    fundWallet: (data: { amount: number; fundingSourceId: string; description?: string }) =>
      apiClient.post<ApiResponse>('/wallet/fund', data),
    withdrawFromWallet: (data: { amount: number; destinationAccountId: string; description?: string }) =>
      apiClient.post<ApiResponse>('/wallet/withdraw', data),
    getTransactions: (params?: any) => apiClient.get<ApiResponse>('/wallet/transactions', { params }),
    getTransaction: (id: string) => apiClient.get<ApiResponse>(`/wallet/transactions/${id}`),
  },

  // Savings endpoints
  savings: {
    getSavingsPlans: (params?: any) => apiClient.get<ApiResponse>('/savings/plans', { params }),
    getSavingsPlan: (id: string) => apiClient.get<ApiResponse>(`/savings/plans/${id}`),
    createSavingsPlan: (data: any) => apiClient.post<ApiResponse>('/savings/plans', data),
    updateSavingsPlan: (id: string, data: any) => apiClient.put<ApiResponse>(`/savings/plans/${id}`, data),
    deleteSavingsPlan: (id: string) => apiClient.delete<ApiResponse>(`/savings/plans/${id}`),
    contributeToSavings: (id: string, data: { amount: number }) =>
      apiClient.post<ApiResponse>(`/savings/plans/${id}/contribute`, data),
    withdrawFromSavings: (id: string, data: { amount: number }) =>
      apiClient.post<ApiResponse>(`/savings/plans/${id}/withdraw`, data),
    getSavingsContributions: (id: string, params?: any) =>
      apiClient.get<ApiResponse>(`/savings/plans/${id}/contributions`, { params }),
  },

  // Investment endpoints
  investments: {
    getInvestmentProducts: (params?: any) => apiClient.get<ApiResponse>('/investments/products', { params }),
    getInvestmentProduct: (id: string) => apiClient.get<ApiResponse>(`/investments/products/${id}`),
    getInvestmentPositions: (params?: any) => apiClient.get<ApiResponse>('/investments/positions', { params }),
    getInvestmentPosition: (id: string) => apiClient.get<ApiResponse>(`/investments/positions/${id}`),
    createInvestmentPosition: (data: { productId: string; amount: number }) =>
      apiClient.post<ApiResponse>('/investments/positions', data),
    redeemInvestmentPosition: (id: string, data: { amount: number }) =>
      apiClient.post<ApiResponse>(`/investments/positions/${id}/redeem`, data),
  },

  // KYC endpoints
  kyc: {
    getKycProfile: () => apiClient.get<ApiResponse>('/kyc/profile'),
    updateKycProfile: (data: any) => apiClient.put<ApiResponse>('/kyc/profile', data),
    getKycDocuments: () => apiClient.get<ApiResponse>('/kyc/documents'),
    uploadKycDocument: (data: FormData) => apiClient.post<ApiResponse>('/kyc/documents', data),
    getKycDocument: (id: string) => apiClient.get<ApiResponse>(`/kyc/documents/${id}`),
    deleteKycDocument: (id: string) => apiClient.delete<ApiResponse>(`/kyc/documents/${id}`),
    submitKycForVerification: () => apiClient.post<ApiResponse>('/kyc/verify'),
  },

  // Admin endpoints
  admin: {
    getUsers: (params?: any) => apiClient.get<ApiResponse>('/admin/users', { params }),
    getUser: (id: string) => apiClient.get<ApiResponse>(`/admin/users/${id}`),
    updateUser: (id: string, data: any) => apiClient.patch<ApiResponse>(`/admin/users/${id}`, data),
    createInvestmentProduct: (data: any) => apiClient.post<ApiResponse>('/admin/investments/products', data),
    updateInvestmentProduct: (id: string, data: any) => apiClient.put<ApiResponse>(`/admin/investments/products/${id}`, data),
    createSavingsTemplate: (data: any) => apiClient.post<ApiResponse>('/admin/savings/templates', data),
    getKpiReports: (params?: any) => apiClient.get<ApiResponse>('/admin/reports/kpis', { params }),
  },
};

// Export the axios instance for direct use if needed
export { apiClient };

// Export types
export type ApiClient = typeof api;
