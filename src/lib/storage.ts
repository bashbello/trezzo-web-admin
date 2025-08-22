// Storage keys
const TOKEN_KEY = import.meta.env.VITE_JWT_STORAGE_KEY || 'trezzo_admin_token'
const REFRESH_TOKEN_KEY = import.meta.env.VITE_REFRESH_TOKEN_KEY || 'trezzo_admin_refresh_token'
const USER_KEY = 'trezzo_admin_user'
const THEME_KEY = 'trezzo_admin_theme'
const SETTINGS_KEY = 'trezzo_admin_settings'

// Storage utility class
class Storage {
  // Token management
  setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token)
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY)
  }

  clearToken(): void {
    localStorage.removeItem(TOKEN_KEY)
  }

  // Refresh token management
  setRefreshToken(token: string): void {
    localStorage.setItem(REFRESH_TOKEN_KEY, token)
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_TOKEN_KEY)
  }

  clearRefreshToken(): void {
    localStorage.removeItem(REFRESH_TOKEN_KEY)
  }

  // User data management
  setUser(user: any): void {
    localStorage.setItem(USER_KEY, JSON.stringify(user))
  }

  getUser(): any | null {
    const user = localStorage.getItem(USER_KEY)
    return user ? JSON.parse(user) : null
  }

  clearUser(): void {
    localStorage.removeItem(USER_KEY)
  }

  // Theme management
  setTheme(theme: string): void {
    localStorage.setItem(THEME_KEY, theme)
  }

  getTheme(): string | null {
    return localStorage.getItem(THEME_KEY)
  }

  clearTheme(): void {
    localStorage.removeItem(THEME_KEY)
  }

  // Settings management
  setSettings(settings: any): void {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  }

  getSettings(): any | null {
    const settings = localStorage.getItem(SETTINGS_KEY)
    return settings ? JSON.parse(settings) : null
  }

  clearSettings(): void {
    localStorage.removeItem(SETTINGS_KEY)
  }

  // Generic storage methods
  setItem(key: string, value: any): void {
    if (typeof value === 'object') {
      localStorage.setItem(key, JSON.stringify(value))
    } else {
      localStorage.setItem(key, String(value))
    }
  }

  getItem<T = any>(key: string): T | null {
    const item = localStorage.getItem(key)
    if (item === null) return null
    
    try {
      return JSON.parse(item)
    } catch {
      return item as T
    }
  }

  removeItem(key: string): void {
    localStorage.removeItem(key)
  }

  // Clear all app data
  clearAll(): void {
    this.clearToken()
    this.clearRefreshToken()
    this.clearUser()
    this.clearTheme()
    this.clearSettings()
  }

  // Check if storage is available
  isAvailable(): boolean {
    try {
      const test = '__storage_test__'
      localStorage.setItem(test, test)
      localStorage.removeItem(test)
      return true
    } catch {
      return false
    }
  }

  // Get storage size
  getSize(): number {
    let size = 0
    for (const key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        size += localStorage[key].length + key.length
      }
    }
    return size
  }

  // Get storage usage percentage (assuming 5MB limit)
  getUsagePercentage(): number {
    const maxSize = 5 * 1024 * 1024 // 5MB
    const currentSize = this.getSize()
    return (currentSize / maxSize) * 100
  }
}

// Export storage instance
export const storage = new Storage()

// Session storage utility (for temporary data)
class SessionStorage {
  setItem(key: string, value: any): void {
    if (typeof value === 'object') {
      sessionStorage.setItem(key, JSON.stringify(value))
    } else {
      sessionStorage.setItem(key, String(value))
    }
  }

  getItem<T = any>(key: string): T | null {
    const item = sessionStorage.getItem(key)
    if (item === null) return null
    
    try {
      return JSON.parse(item)
    } catch {
      return item as T
    }
  }

  removeItem(key: string): void {
    sessionStorage.removeItem(key)
  }

  clear(): void {
    sessionStorage.clear()
  }

  isAvailable(): boolean {
    try {
      const test = '__session_storage_test__'
      sessionStorage.setItem(test, test)
      sessionStorage.removeItem(test)
      return true
    } catch {
      return false
    }
  }
}

// Export session storage instance
export const sessionStorage = new SessionStorage()

export default storage
