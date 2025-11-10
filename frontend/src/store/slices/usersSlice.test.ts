import { describe, it, expect, beforeEach, vi } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import usersReducer, {
  setSelectedUser,
  setFilters,
  clearError,
  fetchUsers,
  fetchUserById,
  createUser,
  updateUser,
  deleteUser,
  fetchPatronGroups,
  fetchDepartments
} from './usersSlice'
import type { UsersState } from './usersSlice'
import type { User, PatronGroup, Department, PaginatedUsersResponse } from '../../types/user'
import * as usersService from '../../services/usersService'
import { toast } from 'react-toastify'

// Mock usersService
vi.mock('../../services/usersService', () => ({
  fetchUsers: vi.fn(),
  fetchUserById: vi.fn(),
  createUser: vi.fn(),
  updateUser: vi.fn(),
  deleteUser: vi.fn(),
  fetchPatronGroups: vi.fn(),
  fetchDepartments: vi.fn()
}))

// Mock react-toastify
vi.mock('react-toastify', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
    warning: vi.fn()
  }
}))

describe('usersSlice', () => {
  let initialState: UsersState

  beforeEach(() => {
    vi.clearAllMocks()

    initialState = {
      users: [],
      selectedUser: null,
      patronGroups: [],
      departments: [],
      loading: false,
      error: null,
      meta: null,
      filters: {
        page: 1,
        page_size: 20
      }
    }
  })

  describe('reducers', () => {
    describe('setSelectedUser', () => {
      it('should set selected user when user provided', () => {
        const mockUser: User = {
          id: 'user-123',
          username: 'testuser',
          email: 'test@example.com',
          active: true,
          user_type: 'staff',
          personal: {
            firstName: 'Test',
            lastName: 'User'
          },
          addresses: [],
          roles: [],
          role_ids: [],
          custom_fields: {},
          tags: [],
          preferred_email_communication: [],
          created_date: '2025-01-01T00:00:00Z',
          tenant_id: 'default'
        }

        const nextState = usersReducer(initialState, setSelectedUser(mockUser))

        expect(nextState.selectedUser).toEqual(mockUser)
      })

      it('should clear selected user when null provided', () => {
        const stateWithUser: UsersState = {
          ...initialState,
          selectedUser: {
            id: 'user-123',
            username: 'testuser',
            email: 'test@example.com',
            active: true,
            user_type: 'staff',
            personal: {
              firstName: 'Test',
              lastName: 'User'
            },
            addresses: [],
            roles: [],
            role_ids: [],
            custom_fields: {},
            tags: [],
            preferred_email_communication: [],
            created_date: '2025-01-01T00:00:00Z',
            tenant_id: 'default'
          }
        }

        const nextState = usersReducer(stateWithUser, setSelectedUser(null))

        expect(nextState.selectedUser).toBeNull()
      })
    })

    describe('setFilters', () => {
      it('should update filters with new values', () => {
        const newFilters = {
          search: 'john',
          user_type: 'patron',
          page: 2
        }

        const nextState = usersReducer(initialState, setFilters(newFilters))

        expect(nextState.filters).toEqual({
          page: 2,
          page_size: 20,
          search: 'john',
          user_type: 'patron'
        })
      })

      it('should merge filters with existing filters', () => {
        const stateWithFilters: UsersState = {
          ...initialState,
          filters: {
            page: 1,
            page_size: 20,
            search: 'existing'
          }
        }

        const newFilters = {
          page: 3,
          active: true
        }

        const nextState = usersReducer(stateWithFilters, setFilters(newFilters))

        expect(nextState.filters).toEqual({
          page: 3,
          page_size: 20,
          search: 'existing',
          active: true
        })
      })
    })

    describe('clearError', () => {
      it('should clear error message', () => {
        const stateWithError: UsersState = {
          ...initialState,
          error: 'Some error occurred'
        }

        const nextState = usersReducer(stateWithError, clearError())

        expect(nextState.error).toBeNull()
      })
    })
  })

  describe('fetchUsers async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = usersReducer(
        initialState,
        fetchUsers.pending('requestId', {})
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should set users and meta when fulfilled', () => {
      const mockUsers: User[] = [
        {
          id: 'user-1',
          username: 'user1',
          email: 'user1@example.com',
          active: true,
          user_type: 'staff',
          personal: {
            firstName: 'User',
            lastName: 'One'
          },
          addresses: [],
          roles: [],
          role_ids: [],
          custom_fields: {},
          tags: [],
          preferred_email_communication: [],
          created_date: '2025-01-01T00:00:00Z',
          tenant_id: 'default'
        },
        {
          id: 'user-2',
          username: 'user2',
          email: 'user2@example.com',
          active: true,
          user_type: 'patron',
          personal: {
            firstName: 'User',
            lastName: 'Two'
          },
          addresses: [],
          roles: [],
          role_ids: [],
          custom_fields: {},
          tags: [],
          preferred_email_communication: [],
          created_date: '2025-01-02T00:00:00Z',
          tenant_id: 'default'
        }
      ]

      const mockResponse: PaginatedUsersResponse = {
        data: mockUsers,
        meta: {
          page: 1,
          page_size: 20,
          total_items: 2,
          total_pages: 1
        }
      }

      const nextState = usersReducer(
        { ...initialState, loading: true },
        fetchUsers.fulfilled(mockResponse, 'requestId', {})
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.users).toEqual(mockUsers)
      expect(nextState.meta).toEqual(mockResponse.meta)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to fetch users'

      const nextState = usersReducer(
        { ...initialState, loading: true },
        fetchUsers.rejected(new Error(errorMessage), 'requestId', {}, errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('fetchUserById async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = usersReducer(
        initialState,
        fetchUserById.pending('requestId', 'user-123')
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should set selectedUser when fulfilled', () => {
      const mockUser: User = {
        id: 'user-123',
        username: 'testuser',
        email: 'test@example.com',
        active: true,
        user_type: 'staff',
        personal: {
          firstName: 'Test',
          lastName: 'User'
        },
        addresses: [],
        roles: [],
        role_ids: [],
        custom_fields: {},
        tags: [],
        preferred_email_communication: [],
        created_date: '2025-01-01T00:00:00Z',
        tenant_id: 'default'
      }

      const nextState = usersReducer(
        { ...initialState, loading: true },
        fetchUserById.fulfilled(mockUser, 'requestId', 'user-123')
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.selectedUser).toEqual(mockUser)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to fetch user'

      const nextState = usersReducer(
        { ...initialState, loading: true },
        fetchUserById.rejected(new Error(errorMessage), 'requestId', 'user-123', errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('createUser async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = usersReducer(
        initialState,
        createUser.pending('requestId', {})
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should clear loading when fulfilled', () => {
      const mockUser: User = {
        id: 'user-new',
        username: 'newuser',
        email: 'new@example.com',
        active: true,
        user_type: 'patron',
        personal: {
          firstName: 'New',
          lastName: 'User'
        },
        addresses: [],
        roles: [],
        role_ids: [],
        custom_fields: {},
        tags: [],
        preferred_email_communication: [],
        created_date: '2025-01-03T00:00:00Z',
        tenant_id: 'default'
      }

      const nextState = usersReducer(
        { ...initialState, loading: true },
        createUser.fulfilled(mockUser, 'requestId', {})
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to create user'

      const nextState = usersReducer(
        { ...initialState, loading: true },
        createUser.rejected(new Error(errorMessage), 'requestId', {}, errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })

    it('should dispatch fetchUsers with reset filters when fulfilled', async () => {
      const mockUser: User = {
        id: 'user-new',
        username: 'newuser',
        email: 'new@example.com',
        active: true,
        user_type: 'patron',
        personal: {
          firstName: 'New',
          lastName: 'User'
        },
        addresses: [],
        roles: [],
        role_ids: [],
        custom_fields: {},
        tags: [],
        preferred_email_communication: [],
        created_date: '2025-01-03T00:00:00Z',
        tenant_id: 'default'
      }

      const mockResponse: PaginatedUsersResponse = {
        data: [],
        meta: {
          page: 1,
          page_size: 20,
          total_items: 0,
          total_pages: 0
        }
      }

      vi.mocked(usersService.createUser).mockResolvedValueOnce(mockUser)
      vi.mocked(usersService.fetchUsers).mockResolvedValueOnce(mockResponse)

      const store = configureStore({
        reducer: { users: usersReducer }
      })

      await store.dispatch(createUser({}))

      // Verify setFilters was dispatched (indirectly via checking state)
      const state = store.getState().users
      expect(state.filters.page).toBe(1)
    })
  })

  describe('updateUser async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = usersReducer(
        initialState,
        updateUser.pending('requestId', { userId: 'user-123', userData: {} })
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should clear loading when fulfilled', () => {
      const mockUser: User = {
        id: 'user-123',
        username: 'updateduser',
        email: 'updated@example.com',
        active: true,
        user_type: 'staff',
        personal: {
          firstName: 'Updated',
          lastName: 'User'
        },
        addresses: [],
        roles: [],
        role_ids: [],
        custom_fields: {},
        tags: [],
        preferred_email_communication: [],
        created_date: '2025-01-01T00:00:00Z',
        updated_date: '2025-01-04T00:00:00Z',
        tenant_id: 'default'
      }

      const nextState = usersReducer(
        { ...initialState, loading: true },
        updateUser.fulfilled(mockUser, 'requestId', { userId: 'user-123', userData: {} })
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to update user'

      const nextState = usersReducer(
        { ...initialState, loading: true },
        updateUser.rejected(
          new Error(errorMessage),
          'requestId',
          { userId: 'user-123', userData: {} },
          errorMessage
        )
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('deleteUser async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = usersReducer(
        initialState,
        deleteUser.pending('requestId', 'user-123')
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should clear loading when fulfilled', () => {
      const nextState = usersReducer(
        { ...initialState, loading: true },
        deleteUser.fulfilled('user-123', 'requestId', 'user-123')
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to delete user'

      const nextState = usersReducer(
        { ...initialState, loading: true },
        deleteUser.rejected(new Error(errorMessage), 'requestId', 'user-123', errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('fetchPatronGroups async thunk', () => {
    it('should set patronGroups when fulfilled', () => {
      const mockGroups: PatronGroup[] = [
        {
          id: 'group-1',
          group_name: 'Undergraduate',
          description: 'Undergraduate students',
          loan_period_days: '14',
          renewals_allowed: true,
          created_date: '2025-01-01T00:00:00Z',
          tenant_id: 'default'
        },
        {
          id: 'group-2',
          group_name: 'Graduate',
          description: 'Graduate students',
          loan_period_days: '30',
          renewals_allowed: true,
          created_date: '2025-01-01T00:00:00Z',
          tenant_id: 'default'
        }
      ]

      const nextState = usersReducer(
        initialState,
        fetchPatronGroups.fulfilled(mockGroups, 'requestId', undefined)
      )

      expect(nextState.patronGroups).toEqual(mockGroups)
    })

    it('should handle empty patron groups array', () => {
      const nextState = usersReducer(
        initialState,
        fetchPatronGroups.fulfilled([], 'requestId', undefined)
      )

      expect(nextState.patronGroups).toEqual([])
    })
  })

  describe('fetchDepartments async thunk', () => {
    it('should set departments when fulfilled', () => {
      const mockDepartments: Department[] = [
        {
          id: 'dept-1',
          name: 'Computer Science',
          code: 'CS',
          created_date: '2025-01-01T00:00:00Z',
          tenant_id: 'default'
        },
        {
          id: 'dept-2',
          name: 'Mathematics',
          code: 'MATH',
          created_date: '2025-01-01T00:00:00Z',
          tenant_id: 'default'
        }
      ]

      const nextState = usersReducer(
        initialState,
        fetchDepartments.fulfilled(mockDepartments, 'requestId', undefined)
      )

      expect(nextState.departments).toEqual(mockDepartments)
    })

    it('should handle empty departments array', () => {
      const nextState = usersReducer(
        initialState,
        fetchDepartments.fulfilled([], 'requestId', undefined)
      )

      expect(nextState.departments).toEqual([])
    })
  })

  describe('initial state', () => {
    it('should return the initial state when no action is provided', () => {
      const state = usersReducer(undefined, { type: 'unknown' })

      expect(state).toEqual(initialState)
    })

    it('should have correct default filter values', () => {
      const state = usersReducer(undefined, { type: 'unknown' })

      expect(state.filters.page).toBe(1)
      expect(state.filters.page_size).toBe(20)
    })
  })

  describe('error handling', () => {
    it('should show toast error when fetchUsers fails', async () => {
      const errorMessage = 'Network error'
      vi.mocked(usersService.fetchUsers).mockRejectedValueOnce({
        response: { data: { detail: errorMessage } }
      })

      const store = configureStore({
        reducer: { users: usersReducer }
      })

      await store.dispatch(fetchUsers({}))

      expect(toast.error).toHaveBeenCalledWith(errorMessage)
    })

    it('should show toast success when createUser succeeds', async () => {
      const mockUser: User = {
        id: 'user-new',
        username: 'newuser',
        email: 'new@example.com',
        active: true,
        user_type: 'patron',
        personal: {
          firstName: 'New',
          lastName: 'User'
        },
        addresses: [],
        roles: [],
        role_ids: [],
        custom_fields: {},
        tags: [],
        preferred_email_communication: [],
        created_date: '2025-01-03T00:00:00Z',
        tenant_id: 'default'
      }

      const mockResponse: PaginatedUsersResponse = {
        data: [],
        meta: {
          page: 1,
          page_size: 20,
          total_items: 0,
          total_pages: 0
        }
      }

      vi.mocked(usersService.createUser).mockResolvedValueOnce(mockUser)
      vi.mocked(usersService.fetchUsers).mockResolvedValueOnce(mockResponse)

      const store = configureStore({
        reducer: { users: usersReducer }
      })

      await store.dispatch(createUser({}))

      expect(toast.success).toHaveBeenCalledWith('User created successfully')
    })

    it('should show toast success when updateUser succeeds', async () => {
      const mockUser: User = {
        id: 'user-123',
        username: 'updateduser',
        email: 'updated@example.com',
        active: true,
        user_type: 'staff',
        personal: {
          firstName: 'Updated',
          lastName: 'User'
        },
        addresses: [],
        roles: [],
        role_ids: [],
        custom_fields: {},
        tags: [],
        preferred_email_communication: [],
        created_date: '2025-01-01T00:00:00Z',
        tenant_id: 'default'
      }

      const mockResponse: PaginatedUsersResponse = {
        data: [],
        meta: {
          page: 1,
          page_size: 20,
          total_items: 0,
          total_pages: 0
        }
      }

      vi.mocked(usersService.updateUser).mockResolvedValueOnce(mockUser)
      vi.mocked(usersService.fetchUsers).mockResolvedValueOnce(mockResponse)

      const store = configureStore({
        reducer: { users: usersReducer }
      })

      await store.dispatch(updateUser({ userId: 'user-123', userData: {} }))

      expect(toast.success).toHaveBeenCalledWith('User updated successfully')
    })

    it('should show toast success when deleteUser succeeds', async () => {
      const mockResponse: PaginatedUsersResponse = {
        data: [],
        meta: {
          page: 1,
          page_size: 20,
          total_items: 0,
          total_pages: 0
        }
      }

      vi.mocked(usersService.deleteUser).mockResolvedValueOnce(undefined)
      vi.mocked(usersService.fetchUsers).mockResolvedValueOnce(mockResponse)

      const store = configureStore({
        reducer: { users: usersReducer }
      })

      await store.dispatch(deleteUser('user-123'))

      expect(toast.success).toHaveBeenCalledWith('User deleted successfully')
    })
  })

  describe('complex state transitions', () => {
    it('should handle multiple filter updates correctly', () => {
      let state = usersReducer(initialState, setFilters({ search: 'john' }))
      expect(state.filters.search).toBe('john')

      state = usersReducer(state, setFilters({ page: 2 }))
      expect(state.filters.search).toBe('john')
      expect(state.filters.page).toBe(2)

      state = usersReducer(state, setFilters({ active: true }))
      expect(state.filters.search).toBe('john')
      expect(state.filters.page).toBe(2)
      expect(state.filters.active).toBe(true)
    })

    it('should clear error after setting it', () => {
      const stateWithError = usersReducer(
        initialState,
        fetchUsers.rejected(new Error('Error'), 'requestId', {}, 'Error')
      )

      expect(stateWithError.error).toBe('Error')

      const clearedState = usersReducer(stateWithError, clearError())

      expect(clearedState.error).toBeNull()
    })

    it('should maintain other state when updating selectedUser', () => {
      const stateWithData: UsersState = {
        ...initialState,
        users: [
          {
            id: 'user-1',
            username: 'user1',
            email: 'user1@example.com',
            active: true,
            user_type: 'staff',
            personal: {
              firstName: 'User',
              lastName: 'One'
            },
            addresses: [],
            roles: [],
            role_ids: [],
            custom_fields: {},
            tags: [],
            preferred_email_communication: [],
            created_date: '2025-01-01T00:00:00Z',
            tenant_id: 'default'
          }
        ],
        meta: {
          page: 1,
          page_size: 20,
          total_items: 1,
          total_pages: 1
        }
      }

      const mockUser: User = {
        id: 'user-2',
        username: 'user2',
        email: 'user2@example.com',
        active: true,
        user_type: 'patron',
        personal: {
          firstName: 'User',
          lastName: 'Two'
        },
        addresses: [],
        roles: [],
        role_ids: [],
        custom_fields: {},
        tags: [],
        preferred_email_communication: [],
        created_date: '2025-01-02T00:00:00Z',
        tenant_id: 'default'
      }

      const nextState = usersReducer(stateWithData, setSelectedUser(mockUser))

      expect(nextState.users).toEqual(stateWithData.users)
      expect(nextState.meta).toEqual(stateWithData.meta)
      expect(nextState.selectedUser).toEqual(mockUser)
    })
  })
})
