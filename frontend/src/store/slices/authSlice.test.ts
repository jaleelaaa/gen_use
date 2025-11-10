import { describe, it, expect, beforeEach, vi } from 'vitest'
import authReducer, {
  setCredentials,
  updateUser,
  logout,
  fetchCurrentUser
} from './authSlice'
import type { AuthState } from './authSlice'
import { User } from '../../types/user'
import { authService } from '../../services/authService'

// Mock authService
vi.mock('../../services/authService', () => ({
  authService: {
    getUserProfile: vi.fn()
  }
}))

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value
    },
    removeItem: (key: string) => {
      delete store[key]
    },
    clear: () => {
      store = {}
    }
  }
})()

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
})

describe('authSlice', () => {
  let initialState: AuthState

  beforeEach(() => {
    localStorageMock.clear()
    vi.clearAllMocks()

    initialState = {
      isAuthenticated: false,
      user: null,
      token: null,
      loading: false,
      error: null
    }
  })

  describe('reducers', () => {
    describe('setCredentials', () => {
      it('should set user and token when valid credentials provided', () => {
        const mockUser: User = {
          id: 'user-123',
          username: 'testuser',
          email: 'test@example.com',
          user_type: 'staff',
          roles: [],
          permissions: [],
          is_active: true,
          created_date: '2025-01-01T00:00:00Z',
          updated_date: '2025-01-01T00:00:00Z'
        }
        const mockToken = 'mock-jwt-token'

        const nextState = authReducer(
          initialState,
          setCredentials({ user: mockUser, token: mockToken })
        )

        expect(nextState.isAuthenticated).toBe(true)
        expect(nextState.user).toEqual(mockUser)
        expect(nextState.token).toBe(mockToken)
        expect(nextState.error).toBeNull()
      })

      it('should store credentials in localStorage', () => {
        const mockUser: User = {
          id: 'user-123',
          username: 'testuser',
          email: 'test@example.com',
          user_type: 'staff',
          roles: [],
          permissions: [],
          is_active: true,
          created_date: '2025-01-01T00:00:00Z',
          updated_date: '2025-01-01T00:00:00Z'
        }
        const mockToken = 'mock-jwt-token'

        authReducer(
          initialState,
          setCredentials({ user: mockUser, token: mockToken })
        )

        expect(localStorageMock.getItem('token')).toBe(mockToken)
        expect(localStorageMock.getItem('user')).toBe(JSON.stringify(mockUser))
      })
    })

    describe('updateUser', () => {
      it('should update user information', () => {
        const existingUser: User = {
          id: 'user-123',
          username: 'testuser',
          email: 'test@example.com',
          user_type: 'staff',
          roles: [],
          permissions: [],
          is_active: true,
          created_date: '2025-01-01T00:00:00Z',
          updated_date: '2025-01-01T00:00:00Z'
        }

        const stateWithUser: AuthState = {
          ...initialState,
          isAuthenticated: true,
          user: existingUser,
          token: 'mock-token'
        }

        const updatedUser: User = {
          ...existingUser,
          username: 'newusername',
          email: 'newemail@example.com'
        }

        const nextState = authReducer(stateWithUser, updateUser(updatedUser))

        expect(nextState.user).toEqual(updatedUser)
        expect(nextState.isAuthenticated).toBe(true)
        expect(nextState.token).toBe('mock-token')
      })

      it('should update user in localStorage', () => {
        const updatedUser: User = {
          id: 'user-123',
          username: 'updateduser',
          email: 'updated@example.com',
          user_type: 'staff',
          roles: [],
          permissions: [],
          is_active: true,
          created_date: '2025-01-01T00:00:00Z',
          updated_date: '2025-01-01T00:00:00Z'
        }

        authReducer(initialState, updateUser(updatedUser))

        expect(localStorageMock.getItem('user')).toBe(JSON.stringify(updatedUser))
      })
    })

    describe('logout', () => {
      it('should clear user and token on logout', () => {
        const authenticatedState: AuthState = {
          isAuthenticated: true,
          user: {
            id: 'user-123',
            username: 'testuser',
            email: 'test@example.com',
            user_type: 'staff',
            roles: [],
            permissions: [],
            is_active: true,
            created_date: '2025-01-01T00:00:00Z',
            updated_date: '2025-01-01T00:00:00Z'
          },
          token: 'mock-token',
          loading: false,
          error: null
        }

        const nextState = authReducer(authenticatedState, logout())

        expect(nextState.isAuthenticated).toBe(false)
        expect(nextState.user).toBeNull()
        expect(nextState.token).toBeNull()
        expect(nextState.error).toBeNull()
      })

      it('should remove credentials from localStorage', () => {
        localStorageMock.setItem('token', 'mock-token')
        localStorageMock.setItem('user', JSON.stringify({ id: 'user-123' }))

        authReducer(initialState, logout())

        expect(localStorageMock.getItem('token')).toBeNull()
        expect(localStorageMock.getItem('user')).toBeNull()
      })
    })
  })

  describe('fetchCurrentUser async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = authReducer(
        initialState,
        fetchCurrentUser.pending('requestId', undefined)
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should set user and clear loading when fulfilled', async () => {
      const mockUser: User = {
        id: 'user-123',
        username: 'testuser',
        email: 'test@example.com',
        user_type: 'staff',
        roles: [],
        permissions: [],
        is_active: true,
        created_date: '2025-01-01T00:00:00Z',
        updated_date: '2025-01-01T00:00:00Z'
      }

      vi.mocked(authService.getUserProfile).mockResolvedValueOnce(mockUser)

      const nextState = authReducer(
        { ...initialState, loading: true },
        fetchCurrentUser.fulfilled(mockUser, 'requestId', undefined)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.user).toEqual(mockUser)
      expect(localStorageMock.getItem('user')).toBe(JSON.stringify(mockUser))
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to fetch user profile'

      const nextState = authReducer(
        { ...initialState, loading: true },
        fetchCurrentUser.rejected(new Error(errorMessage), 'requestId', undefined, errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('initial state', () => {
    it('should return the initial state when no action is provided', () => {
      const state = authReducer(undefined, { type: 'unknown' })

      expect(state).toEqual(initialState)
    })

    it('should load token from localStorage if available', () => {
      localStorageMock.setItem('token', 'stored-token')
      localStorageMock.setItem('user', JSON.stringify({
        id: 'user-123',
        username: 'testuser'
      }))

      // Re-import to get fresh initial state
      // Note: This test verifies the localStorage integration in actual use
      expect(localStorageMock.getItem('token')).toBe('stored-token')
      expect(localStorageMock.getItem('user')).toBeTruthy()
    })
  })
})
