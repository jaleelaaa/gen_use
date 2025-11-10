/**
 * Dashboard Redux Slice Tests
 * Tests statistics fetching, auto-refresh, and state management
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import dashboardReducer, {
  clearError,
  fetchDashboardStats,
  fetchRecentLoans
} from './dashboardSlice'
import type { DashboardState, DashboardStats, Loan } from './dashboardSlice'
import api from '../../services/api'

// Mock api
vi.mock('../../services/api', () => ({
  default: {
    get: vi.fn()
  }
}))

describe('dashboardSlice', () => {
  let initialState: DashboardState

  beforeEach(() => {
    vi.clearAllMocks()

    initialState = {
      stats: {
        totalItems: 0,
        activeLoans: 0,
        totalUsers: 0,
        overdueItems: 0
      },
      recentLoans: [],
      loading: false,
      error: null
    }
  })

  describe('reducers', () => {
    describe('clearError', () => {
      it('should clear error message', () => {
        const stateWithError: DashboardState = {
          ...initialState,
          error: 'Some error occurred'
        }

        const nextState = dashboardReducer(stateWithError, clearError())

        expect(nextState.error).toBeNull()
      })

      it('should not affect other state properties', () => {
        const stateWithData: DashboardState = {
          stats: {
            totalItems: 100,
            activeLoans: 50,
            totalUsers: 200,
            overdueItems: 10
          },
          recentLoans: [
            {
              id: 'loan-1',
              item_title: 'Test Book',
              user_name: 'John Doe',
              status: 'open'
            }
          ],
          loading: false,
          error: 'Error message'
        }

        const nextState = dashboardReducer(stateWithData, clearError())

        expect(nextState.stats).toEqual(stateWithData.stats)
        expect(nextState.recentLoans).toEqual(stateWithData.recentLoans)
        expect(nextState.loading).toBe(false)
        expect(nextState.error).toBeNull()
      })
    })
  })

  describe('fetchDashboardStats async thunk', () => {
    describe('pending', () => {
      it('should set loading to true when pending', () => {
        const nextState = dashboardReducer(
          initialState,
          fetchDashboardStats.pending('requestId', undefined)
        )

        expect(nextState.loading).toBe(true)
        expect(nextState.error).toBeNull()
      })

      it('should clear previous error when pending', () => {
        const stateWithError: DashboardState = {
          ...initialState,
          error: 'Previous error'
        }

        const nextState = dashboardReducer(
          stateWithError,
          fetchDashboardStats.pending('requestId', undefined)
        )

        expect(nextState.loading).toBe(true)
        expect(nextState.error).toBeNull()
      })

      it('should not modify stats when pending', () => {
        const stateWithStats: DashboardState = {
          ...initialState,
          stats: {
            totalItems: 100,
            activeLoans: 50,
            totalUsers: 200,
            overdueItems: 10
          }
        }

        const nextState = dashboardReducer(
          stateWithStats,
          fetchDashboardStats.pending('requestId', undefined)
        )

        expect(nextState.stats).toEqual(stateWithStats.stats)
      })
    })

    describe('fulfilled', () => {
      it('should update stats and clear loading when fulfilled', () => {
        const mockStats: DashboardStats = {
          totalItems: 150,
          activeLoans: 75,
          totalUsers: 300,
          overdueItems: 15
        }

        const nextState = dashboardReducer(
          { ...initialState, loading: true },
          fetchDashboardStats.fulfilled(mockStats, 'requestId', undefined)
        )

        expect(nextState.loading).toBe(false)
        expect(nextState.stats).toEqual(mockStats)
        expect(nextState.error).toBeNull()
      })

      it('should handle stats with zero values', () => {
        const mockStats: DashboardStats = {
          totalItems: 0,
          activeLoans: 0,
          totalUsers: 0,
          overdueItems: 0
        }

        const nextState = dashboardReducer(
          initialState,
          fetchDashboardStats.fulfilled(mockStats, 'requestId', undefined)
        )

        expect(nextState.stats).toEqual(mockStats)
        expect(nextState.loading).toBe(false)
      })

      it('should overwrite existing stats', () => {
        const existingState: DashboardState = {
          ...initialState,
          stats: {
            totalItems: 100,
            activeLoans: 50,
            totalUsers: 200,
            overdueItems: 10
          },
          loading: true
        }

        const newStats: DashboardStats = {
          totalItems: 200,
          activeLoans: 100,
          totalUsers: 400,
          overdueItems: 20
        }

        const nextState = dashboardReducer(
          existingState,
          fetchDashboardStats.fulfilled(newStats, 'requestId', undefined)
        )

        expect(nextState.stats).toEqual(newStats)
        expect(nextState.stats).not.toEqual(existingState.stats)
      })

      it('should not affect recentLoans', () => {
        const stateWithLoans: DashboardState = {
          ...initialState,
          recentLoans: [
            {
              id: 'loan-1',
              item_title: 'Test Book',
              status: 'open'
            }
          ]
        }

        const mockStats: DashboardStats = {
          totalItems: 150,
          activeLoans: 75,
          totalUsers: 300,
          overdueItems: 15
        }

        const nextState = dashboardReducer(
          stateWithLoans,
          fetchDashboardStats.fulfilled(mockStats, 'requestId', undefined)
        )

        expect(nextState.recentLoans).toEqual(stateWithLoans.recentLoans)
      })
    })

    describe('rejected', () => {
      it('should set error and clear loading when rejected', () => {
        const errorMessage = 'Failed to fetch dashboard stats'

        const nextState = dashboardReducer(
          { ...initialState, loading: true },
          fetchDashboardStats.rejected(
            new Error(errorMessage),
            'requestId',
            undefined,
            errorMessage
          )
        )

        expect(nextState.loading).toBe(false)
        expect(nextState.error).toBe(errorMessage)
      })

      it('should use default error message when error message is undefined', () => {
        const nextState = dashboardReducer(
          { ...initialState, loading: true },
          fetchDashboardStats.rejected(
            new Error(),
            'requestId',
            undefined
          )
        )

        expect(nextState.loading).toBe(false)
        expect(nextState.error).toBe('Failed to fetch dashboard stats')
      })

      it('should not modify stats when rejected', () => {
        const stateWithStats: DashboardState = {
          ...initialState,
          stats: {
            totalItems: 100,
            activeLoans: 50,
            totalUsers: 200,
            overdueItems: 10
          },
          loading: true
        }

        const nextState = dashboardReducer(
          stateWithStats,
          fetchDashboardStats.rejected(
            new Error('Network error'),
            'requestId',
            undefined
          )
        )

        expect(nextState.stats).toEqual(stateWithStats.stats)
      })

      it('should handle network errors', () => {
        const networkError = new Error('Network request failed')

        const nextState = dashboardReducer(
          { ...initialState, loading: true },
          fetchDashboardStats.rejected(
            networkError,
            'requestId',
            undefined
          )
        )

        expect(nextState.loading).toBe(false)
        expect(nextState.error).toBe('Network request failed')
      })
    })
  })

  describe('fetchRecentLoans async thunk', () => {
    describe('pending', () => {
      it('should set loading to true when pending', () => {
        const nextState = dashboardReducer(
          initialState,
          fetchRecentLoans.pending('requestId', undefined)
        )

        expect(nextState.loading).toBe(true)
        expect(nextState.error).toBeNull()
      })

      it('should clear previous error when pending', () => {
        const stateWithError: DashboardState = {
          ...initialState,
          error: 'Previous error'
        }

        const nextState = dashboardReducer(
          stateWithError,
          fetchRecentLoans.pending('requestId', undefined)
        )

        expect(nextState.loading).toBe(true)
        expect(nextState.error).toBeNull()
      })

      it('should not modify recentLoans when pending', () => {
        const stateWithLoans: DashboardState = {
          ...initialState,
          recentLoans: [
            {
              id: 'loan-1',
              item_title: 'Test Book',
              status: 'open'
            }
          ]
        }

        const nextState = dashboardReducer(
          stateWithLoans,
          fetchRecentLoans.pending('requestId', undefined)
        )

        expect(nextState.recentLoans).toEqual(stateWithLoans.recentLoans)
      })
    })

    describe('fulfilled', () => {
      it('should update recentLoans and clear loading when fulfilled', () => {
        const mockLoans: Loan[] = [
          {
            id: 'loan-1',
            item_title: 'Book 1',
            user_name: 'John Doe',
            user_barcode: 'BC001',
            due_date: '2025-11-10',
            status: 'open'
          },
          {
            id: 'loan-2',
            item_title: 'Book 2',
            user_name: 'Jane Smith',
            user_barcode: 'BC002',
            due_date: '2025-11-12',
            status: 'open'
          }
        ]

        const nextState = dashboardReducer(
          { ...initialState, loading: true },
          fetchRecentLoans.fulfilled(mockLoans, 'requestId', undefined)
        )

        expect(nextState.loading).toBe(false)
        expect(nextState.recentLoans).toEqual(mockLoans)
        expect(nextState.error).toBeNull()
      })

      it('should handle empty loans array', () => {
        const nextState = dashboardReducer(
          initialState,
          fetchRecentLoans.fulfilled([], 'requestId', undefined)
        )

        expect(nextState.recentLoans).toEqual([])
        expect(nextState.loading).toBe(false)
      })

      it('should overwrite existing loans', () => {
        const existingState: DashboardState = {
          ...initialState,
          recentLoans: [
            {
              id: 'old-loan-1',
              item_title: 'Old Book',
              status: 'open'
            }
          ],
          loading: true
        }

        const newLoans: Loan[] = [
          {
            id: 'new-loan-1',
            item_title: 'New Book 1',
            status: 'open'
          },
          {
            id: 'new-loan-2',
            item_title: 'New Book 2',
            status: 'open'
          }
        ]

        const nextState = dashboardReducer(
          existingState,
          fetchRecentLoans.fulfilled(newLoans, 'requestId', undefined)
        )

        expect(nextState.recentLoans).toEqual(newLoans)
        expect(nextState.recentLoans).not.toEqual(existingState.recentLoans)
        expect(nextState.recentLoans).toHaveLength(2)
      })

      it('should handle loans with optional fields', () => {
        const mockLoans: Loan[] = [
          {
            id: 'loan-1',
            status: 'open'
          },
          {
            id: 'loan-2',
            item_title: 'Book with Title',
            status: 'open'
          },
          {
            id: 'loan-3',
            item_title: 'Complete Loan',
            user_name: 'John Doe',
            user_barcode: 'BC001',
            due_date: '2025-11-15',
            status: 'open'
          }
        ]

        const nextState = dashboardReducer(
          initialState,
          fetchRecentLoans.fulfilled(mockLoans, 'requestId', undefined)
        )

        expect(nextState.recentLoans).toEqual(mockLoans)
        expect(nextState.recentLoans[0].item_title).toBeUndefined()
        expect(nextState.recentLoans[2].item_title).toBe('Complete Loan')
      })

      it('should handle loans with additional backend fields', () => {
        const mockLoans: Loan[] = [
          {
            id: 'loan-1',
            item_title: 'Test Book',
            status: 'open',
            checkout_date: '2025-11-01',
            renewal_count: 2,
            notes: 'Special handling required'
          }
        ]

        const nextState = dashboardReducer(
          initialState,
          fetchRecentLoans.fulfilled(mockLoans, 'requestId', undefined)
        )

        expect(nextState.recentLoans).toEqual(mockLoans)
        expect(nextState.recentLoans[0].checkout_date).toBe('2025-11-01')
        expect(nextState.recentLoans[0].renewal_count).toBe(2)
      })

      it('should not affect stats', () => {
        const stateWithStats: DashboardState = {
          ...initialState,
          stats: {
            totalItems: 100,
            activeLoans: 50,
            totalUsers: 200,
            overdueItems: 10
          }
        }

        const mockLoans: Loan[] = [
          {
            id: 'loan-1',
            item_title: 'Test Book',
            status: 'open'
          }
        ]

        const nextState = dashboardReducer(
          stateWithStats,
          fetchRecentLoans.fulfilled(mockLoans, 'requestId', undefined)
        )

        expect(nextState.stats).toEqual(stateWithStats.stats)
      })
    })

    describe('rejected', () => {
      it('should set error and clear loading when rejected', () => {
        const errorMessage = 'Failed to fetch recent loans'

        const nextState = dashboardReducer(
          { ...initialState, loading: true },
          fetchRecentLoans.rejected(
            new Error(errorMessage),
            'requestId',
            undefined,
            errorMessage
          )
        )

        expect(nextState.loading).toBe(false)
        expect(nextState.error).toBe(errorMessage)
      })

      it('should use default error message when error message is undefined', () => {
        const nextState = dashboardReducer(
          { ...initialState, loading: true },
          fetchRecentLoans.rejected(
            new Error(),
            'requestId',
            undefined
          )
        )

        expect(nextState.loading).toBe(false)
        expect(nextState.error).toBe('Failed to fetch recent loans')
      })

      it('should not modify recentLoans when rejected', () => {
        const stateWithLoans: DashboardState = {
          ...initialState,
          recentLoans: [
            {
              id: 'loan-1',
              item_title: 'Test Book',
              status: 'open'
            }
          ],
          loading: true
        }

        const nextState = dashboardReducer(
          stateWithLoans,
          fetchRecentLoans.rejected(
            new Error('Network error'),
            'requestId',
            undefined
          )
        )

        expect(nextState.recentLoans).toEqual(stateWithLoans.recentLoans)
      })

      it('should handle authentication errors', () => {
        const authError = new Error('Unauthorized access')

        const nextState = dashboardReducer(
          { ...initialState, loading: true },
          fetchRecentLoans.rejected(
            authError,
            'requestId',
            undefined
          )
        )

        expect(nextState.loading).toBe(false)
        expect(nextState.error).toBe('Unauthorized access')
      })
    })
  })

  describe('initial state', () => {
    it('should return the initial state when no action is provided', () => {
      const state = dashboardReducer(undefined, { type: 'unknown' })

      expect(state).toEqual(initialState)
    })

    it('should have correct initial stats values', () => {
      const state = dashboardReducer(undefined, { type: 'unknown' })

      expect(state.stats.totalItems).toBe(0)
      expect(state.stats.activeLoans).toBe(0)
      expect(state.stats.totalUsers).toBe(0)
      expect(state.stats.overdueItems).toBe(0)
    })

    it('should have empty recentLoans initially', () => {
      const state = dashboardReducer(undefined, { type: 'unknown' })

      expect(state.recentLoans).toEqual([])
      expect(state.recentLoans).toHaveLength(0)
    })

    it('should not be loading initially', () => {
      const state = dashboardReducer(undefined, { type: 'unknown' })

      expect(state.loading).toBe(false)
    })

    it('should have no error initially', () => {
      const state = dashboardReducer(undefined, { type: 'unknown' })

      expect(state.error).toBeNull()
    })
  })

  describe('state transitions', () => {
    it('should handle multiple sequential fetchDashboardStats calls', () => {
      const firstStats: DashboardStats = {
        totalItems: 100,
        activeLoans: 50,
        totalUsers: 200,
        overdueItems: 10
      }

      const secondStats: DashboardStats = {
        totalItems: 150,
        activeLoans: 75,
        totalUsers: 250,
        overdueItems: 15
      }

      let state = dashboardReducer(
        initialState,
        fetchDashboardStats.pending('req1', undefined)
      )
      expect(state.loading).toBe(true)

      state = dashboardReducer(
        state,
        fetchDashboardStats.fulfilled(firstStats, 'req1', undefined)
      )
      expect(state.stats).toEqual(firstStats)
      expect(state.loading).toBe(false)

      state = dashboardReducer(
        state,
        fetchDashboardStats.pending('req2', undefined)
      )
      expect(state.loading).toBe(true)

      state = dashboardReducer(
        state,
        fetchDashboardStats.fulfilled(secondStats, 'req2', undefined)
      )
      expect(state.stats).toEqual(secondStats)
      expect(state.loading).toBe(false)
    })

    it('should handle interleaved fetchDashboardStats and fetchRecentLoans', () => {
      const mockStats: DashboardStats = {
        totalItems: 100,
        activeLoans: 50,
        totalUsers: 200,
        overdueItems: 10
      }

      const mockLoans: Loan[] = [
        {
          id: 'loan-1',
          item_title: 'Test Book',
          status: 'open'
        }
      ]

      let state = dashboardReducer(
        initialState,
        fetchDashboardStats.pending('req1', undefined)
      )
      expect(state.loading).toBe(true)

      state = dashboardReducer(
        state,
        fetchDashboardStats.fulfilled(mockStats, 'req1', undefined)
      )
      expect(state.stats).toEqual(mockStats)

      state = dashboardReducer(
        state,
        fetchRecentLoans.pending('req2', undefined)
      )
      expect(state.loading).toBe(true)

      state = dashboardReducer(
        state,
        fetchRecentLoans.fulfilled(mockLoans, 'req2', undefined)
      )
      expect(state.recentLoans).toEqual(mockLoans)
      expect(state.stats).toEqual(mockStats)
      expect(state.loading).toBe(false)
    })

    it('should maintain data integrity after error and recovery', () => {
      const mockStats: DashboardStats = {
        totalItems: 100,
        activeLoans: 50,
        totalUsers: 200,
        overdueItems: 10
      }

      let state = dashboardReducer(
        initialState,
        fetchDashboardStats.fulfilled(mockStats, 'req1', undefined)
      )
      expect(state.stats).toEqual(mockStats)

      state = dashboardReducer(
        state,
        fetchRecentLoans.rejected(
          new Error('Network error'),
          'req2',
          undefined
        )
      )
      expect(state.error).toBeTruthy()
      expect(state.stats).toEqual(mockStats) // Stats should remain unchanged

      state = dashboardReducer(state, clearError())
      expect(state.error).toBeNull()
      expect(state.stats).toEqual(mockStats) // Stats should still be intact
    })
  })

  describe('edge cases', () => {
    it('should handle extremely large stats values', () => {
      const largeStats: DashboardStats = {
        totalItems: 999999999,
        activeLoans: 888888888,
        totalUsers: 777777777,
        overdueItems: 666666666
      }

      const nextState = dashboardReducer(
        initialState,
        fetchDashboardStats.fulfilled(largeStats, 'requestId', undefined)
      )

      expect(nextState.stats).toEqual(largeStats)
    })

    it('should handle negative stats values (data corruption scenario)', () => {
      const negativeStats: DashboardStats = {
        totalItems: -1,
        activeLoans: -5,
        totalUsers: -10,
        overdueItems: -2
      }

      const nextState = dashboardReducer(
        initialState,
        fetchDashboardStats.fulfilled(negativeStats, 'requestId', undefined)
      )

      expect(nextState.stats).toEqual(negativeStats)
    })

    it('should handle large array of recent loans', () => {
      const largeLoansArray: Loan[] = Array.from({ length: 100 }, (_, i) => ({
        id: `loan-${i}`,
        item_title: `Book ${i}`,
        status: 'open' as const
      }))

      const nextState = dashboardReducer(
        initialState,
        fetchRecentLoans.fulfilled(largeLoansArray, 'requestId', undefined)
      )

      expect(nextState.recentLoans).toHaveLength(100)
      expect(nextState.recentLoans[0].id).toBe('loan-0')
      expect(nextState.recentLoans[99].id).toBe('loan-99')
    })

    it('should handle loans with very long strings', () => {
      const longString = 'A'.repeat(10000)
      const mockLoans: Loan[] = [
        {
          id: 'loan-1',
          item_title: longString,
          user_name: longString,
          status: 'open'
        }
      ]

      const nextState = dashboardReducer(
        initialState,
        fetchRecentLoans.fulfilled(mockLoans, 'requestId', undefined)
      )

      expect(nextState.recentLoans[0].item_title).toBe(longString)
      expect(nextState.recentLoans[0].user_name).toBe(longString)
    })

    it('should handle special characters in loan data', () => {
      const mockLoans: Loan[] = [
        {
          id: 'loan-1',
          item_title: 'Book with "quotes" & <special> chars',
          user_name: "O'Brien & Sons",
          status: 'open'
        }
      ]

      const nextState = dashboardReducer(
        initialState,
        fetchRecentLoans.fulfilled(mockLoans, 'requestId', undefined)
      )

      expect(nextState.recentLoans[0].item_title).toBe('Book with "quotes" & <special> chars')
      expect(nextState.recentLoans[0].user_name).toBe("O'Brien & Sons")
    })

    it('should handle Unicode characters in loan data', () => {
      const mockLoans: Loan[] = [
        {
          id: 'loan-1',
          item_title: 'كتاب عربي - Arabic Book 📚',
          user_name: '张三 - Zhang San',
          status: 'open'
        }
      ]

      const nextState = dashboardReducer(
        initialState,
        fetchRecentLoans.fulfilled(mockLoans, 'requestId', undefined)
      )

      expect(nextState.recentLoans[0].item_title).toBe('كتاب عربي - Arabic Book 📚')
      expect(nextState.recentLoans[0].user_name).toBe('张三 - Zhang San')
    })
  })
})
