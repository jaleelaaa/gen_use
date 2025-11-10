/**
 * Tests for circulationSlice Redux state management
 * Covers check-out, check-in, renewals, and loans management
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import circulationReducer, {
  setSelectedLoan,
  setSelectedRequest,
  setLoansFilters,
  setRequestsFilters,
  clearError,
  checkOutItem,
  checkInItem,
  renewLoan,
  fetchLoans,
  fetchRequests,
  createRequest,
  cancelRequest
} from './circulationSlice'
import type { CirculationState } from './circulationSlice'
import type {
  Loan,
  Request,
  CheckOutResponse,
  CheckInResponse,
  RenewResponse,
  PaginatedLoansResponse,
  PaginatedRequestsResponse
} from '../../types/circulation'
import * as circulationService from '../../services/circulationService'
import { toast } from 'react-toastify'

// Mock circulationService
vi.mock('../../services/circulationService', () => ({
  checkOutItem: vi.fn(),
  checkInItem: vi.fn(),
  renewLoan: vi.fn(),
  fetchLoans: vi.fn(),
  fetchRequests: vi.fn(),
  createRequest: vi.fn(),
  cancelRequest: vi.fn()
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

describe('circulationSlice', () => {
  let initialState: CirculationState

  beforeEach(() => {
    vi.clearAllMocks()

    initialState = {
      loans: [],
      requests: [],
      selectedLoan: null,
      selectedRequest: null,
      loading: false,
      error: null,
      loansMeta: null,
      requestsMeta: null,
      loansFilters: {
        page: 1,
        page_size: 20
      },
      requestsFilters: {
        page: 1,
        page_size: 20
      }
    }
  })

  describe('reducers', () => {
    describe('setSelectedLoan', () => {
      it('should set selected loan when loan provided', () => {
        const mockLoan: Loan = {
          id: 'loan-123',
          user_id: 'user-123',
          item_id: 'item-123',
          loan_date: '2025-01-01T00:00:00Z',
          due_date: '2025-01-15T00:00:00Z',
          status: 'open',
          renewal_count: 0,
          max_renewals: 3,
          checkout_service_point_id: 'sp-1',
          created_date: '2025-01-01T00:00:00Z',
          tenant_id: 'default',
          item_barcode: 'ITEM001',
          item_title: 'Test Book',
          user_barcode: 'USER001',
          user_name: 'John Doe'
        }

        const nextState = circulationReducer(initialState, setSelectedLoan(mockLoan))

        expect(nextState.selectedLoan).toEqual(mockLoan)
      })

      it('should clear selected loan when null provided', () => {
        const stateWithLoan: CirculationState = {
          ...initialState,
          selectedLoan: {
            id: 'loan-123',
            user_id: 'user-123',
            item_id: 'item-123',
            loan_date: '2025-01-01T00:00:00Z',
            due_date: '2025-01-15T00:00:00Z',
            status: 'open',
            renewal_count: 0,
            max_renewals: 3,
            checkout_service_point_id: 'sp-1',
            created_date: '2025-01-01T00:00:00Z',
            tenant_id: 'default'
          }
        }

        const nextState = circulationReducer(stateWithLoan, setSelectedLoan(null))

        expect(nextState.selectedLoan).toBeNull()
      })
    })

    describe('setSelectedRequest', () => {
      it('should set selected request when request provided', () => {
        const mockRequest: Request = {
          id: 'request-123',
          user_id: 'user-123',
          item_id: 'item-123',
          request_type: 'hold',
          request_date: '2025-01-01T00:00:00Z',
          status: 'open_not_yet_filled',
          position: 1,
          fulfillment_preference: 'Hold Shelf',
          pickup_service_point_id: 'sp-1',
          created_date: '2025-01-01T00:00:00Z',
          tenant_id: 'default',
          item_barcode: 'ITEM001',
          item_title: 'Test Book',
          user_barcode: 'USER001',
          user_name: 'Jane Doe'
        }

        const nextState = circulationReducer(initialState, setSelectedRequest(mockRequest))

        expect(nextState.selectedRequest).toEqual(mockRequest)
      })

      it('should clear selected request when null provided', () => {
        const stateWithRequest: CirculationState = {
          ...initialState,
          selectedRequest: {
            id: 'request-123',
            user_id: 'user-123',
            item_id: 'item-123',
            request_type: 'hold',
            request_date: '2025-01-01T00:00:00Z',
            status: 'open_not_yet_filled',
            position: 1,
            fulfillment_preference: 'Hold Shelf',
            created_date: '2025-01-01T00:00:00Z',
            tenant_id: 'default'
          }
        }

        const nextState = circulationReducer(stateWithRequest, setSelectedRequest(null))

        expect(nextState.selectedRequest).toBeNull()
      })
    })

    describe('setLoansFilters', () => {
      it('should update loans filters with new values', () => {
        const newFilters = {
          user_id: 'user-123',
          status: 'open' as const,
          page: 2
        }

        const nextState = circulationReducer(initialState, setLoansFilters(newFilters))

        expect(nextState.loansFilters).toEqual({
          page: 2,
          page_size: 20,
          user_id: 'user-123',
          status: 'open'
        })
      })

      it('should merge filters with existing filters', () => {
        const stateWithFilters: CirculationState = {
          ...initialState,
          loansFilters: {
            page: 1,
            page_size: 20,
            user_id: 'user-123'
          }
        }

        const newFilters = {
          page: 3,
          overdue_only: true
        }

        const nextState = circulationReducer(stateWithFilters, setLoansFilters(newFilters))

        expect(nextState.loansFilters).toEqual({
          page: 3,
          page_size: 20,
          user_id: 'user-123',
          overdue_only: true
        })
      })
    })

    describe('setRequestsFilters', () => {
      it('should update requests filters with new values', () => {
        const newFilters = {
          user_id: 'user-123',
          status: 'open_not_yet_filled' as const,
          page: 2
        }

        const nextState = circulationReducer(initialState, setRequestsFilters(newFilters))

        expect(nextState.requestsFilters).toEqual({
          page: 2,
          page_size: 20,
          user_id: 'user-123',
          status: 'open_not_yet_filled'
        })
      })

      it('should merge filters with existing filters', () => {
        const stateWithFilters: CirculationState = {
          ...initialState,
          requestsFilters: {
            page: 1,
            page_size: 20,
            item_id: 'item-123'
          }
        }

        const newFilters = {
          page: 2,
          request_type: 'hold' as const
        }

        const nextState = circulationReducer(stateWithFilters, setRequestsFilters(newFilters))

        expect(nextState.requestsFilters).toEqual({
          page: 2,
          page_size: 20,
          item_id: 'item-123',
          request_type: 'hold'
        })
      })
    })

    describe('clearError', () => {
      it('should clear error message', () => {
        const stateWithError: CirculationState = {
          ...initialState,
          error: 'Some error occurred'
        }

        const nextState = circulationReducer(stateWithError, clearError())

        expect(nextState.error).toBeNull()
      })
    })
  })

  describe('checkOutItem async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = circulationReducer(
        initialState,
        checkOutItem.pending('requestId', {
          item_barcode: 'ITEM001',
          user_barcode: 'USER001',
          service_point_id: 'sp-1'
        })
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should clear loading when fulfilled', () => {
      const mockResponse: CheckOutResponse = {
        loan_id: 'loan-123',
        item_id: 'item-123',
        user_id: 'user-123',
        item_barcode: 'ITEM001',
        user_barcode: 'USER001',
        loan_date: '2025-01-01T00:00:00Z',
        due_date: '2025-01-15T00:00:00Z',
        status: 'open',
        item_title: 'Test Book',
        user_name: 'John Doe'
      }

      const nextState = circulationReducer(
        { ...initialState, loading: true },
        checkOutItem.fulfilled(mockResponse, 'requestId', {
          item_barcode: 'ITEM001',
          user_barcode: 'USER001',
          service_point_id: 'sp-1'
        })
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to check out item'

      const nextState = circulationReducer(
        { ...initialState, loading: true },
        checkOutItem.rejected(
          new Error(errorMessage),
          'requestId',
          {
            item_barcode: 'ITEM001',
            user_barcode: 'USER001',
            service_point_id: 'sp-1'
          },
          errorMessage
        )
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })

    it('should show success toast with due date when fulfilled', async () => {
      const mockResponse: CheckOutResponse = {
        loan_id: 'loan-123',
        item_id: 'item-123',
        user_id: 'user-123',
        item_barcode: 'ITEM001',
        user_barcode: 'USER001',
        loan_date: '2025-01-01T00:00:00Z',
        due_date: '2025-01-15T00:00:00Z',
        status: 'open'
      }

      vi.mocked(circulationService.checkOutItem).mockResolvedValueOnce(mockResponse)

      const store = configureStore({
        reducer: { circulation: circulationReducer }
      })

      await store.dispatch(
        checkOutItem({
          item_barcode: 'ITEM001',
          user_barcode: 'USER001',
          service_point_id: 'sp-1'
        })
      )

      expect(toast.success).toHaveBeenCalled()
      expect(vi.mocked(toast.success).mock.calls[0][0]).toContain('checked out successfully')
    })
  })

  describe('checkInItem async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = circulationReducer(
        initialState,
        checkInItem.pending('requestId', {
          item_barcode: 'ITEM001',
          service_point_id: 'sp-1'
        })
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should clear loading when fulfilled', () => {
      const mockResponse: CheckInResponse = {
        loan_id: 'loan-123',
        item_id: 'item-123',
        user_id: 'user-123',
        item_barcode: 'ITEM001',
        loan_date: '2025-01-01T00:00:00Z',
        due_date: '2025-01-15T00:00:00Z',
        return_date: '2025-01-10T00:00:00Z',
        status: 'closed',
        was_overdue: false
      }

      const nextState = circulationReducer(
        { ...initialState, loading: true },
        checkInItem.fulfilled(mockResponse, 'requestId', {
          item_barcode: 'ITEM001',
          service_point_id: 'sp-1'
        })
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to check in item'

      const nextState = circulationReducer(
        { ...initialState, loading: true },
        checkInItem.rejected(
          new Error(errorMessage),
          'requestId',
          {
            item_barcode: 'ITEM001',
            service_point_id: 'sp-1'
          },
          errorMessage
        )
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })

    it('should show success toast when check-in successful', async () => {
      const mockResponse: CheckInResponse = {
        loan_id: 'loan-123',
        item_id: 'item-123',
        user_id: 'user-123',
        item_barcode: 'ITEM001',
        loan_date: '2025-01-01T00:00:00Z',
        due_date: '2025-01-15T00:00:00Z',
        return_date: '2025-01-10T00:00:00Z',
        status: 'closed',
        was_overdue: false
      }

      vi.mocked(circulationService.checkInItem).mockResolvedValueOnce(mockResponse)

      const store = configureStore({
        reducer: { circulation: circulationReducer }
      })

      await store.dispatch(
        checkInItem({
          item_barcode: 'ITEM001',
          service_point_id: 'sp-1'
        })
      )

      expect(toast.success).toHaveBeenCalledWith('Item checked in successfully')
    })

    it('should show warning toast when overdue fine applied', async () => {
      const mockResponse: CheckInResponse = {
        loan_id: 'loan-123',
        item_id: 'item-123',
        user_id: 'user-123',
        item_barcode: 'ITEM001',
        loan_date: '2025-01-01T00:00:00Z',
        due_date: '2025-01-15T00:00:00Z',
        return_date: '2025-01-20T00:00:00Z',
        status: 'closed',
        was_overdue: true,
        fine_amount: 5.5
      }

      vi.mocked(circulationService.checkInItem).mockResolvedValueOnce(mockResponse)

      const store = configureStore({
        reducer: { circulation: circulationReducer }
      })

      await store.dispatch(
        checkInItem({
          item_barcode: 'ITEM001',
          service_point_id: 'sp-1'
        })
      )

      expect(toast.warning).toHaveBeenCalled()
      expect(vi.mocked(toast.warning).mock.calls[0][0]).toContain('Overdue fine: $5.50')
    })
  })

  describe('renewLoan async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = circulationReducer(
        initialState,
        renewLoan.pending('requestId', {
          item_barcode: 'ITEM001'
        })
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should clear loading when fulfilled', () => {
      const mockResponse: RenewResponse = {
        loan_id: 'loan-123',
        item_id: 'item-123',
        user_id: 'user-123',
        previous_due_date: '2025-01-15T00:00:00Z',
        new_due_date: '2025-01-29T00:00:00Z',
        renewal_count: 1,
        max_renewals: 3
      }

      const nextState = circulationReducer(
        { ...initialState, loading: true },
        renewLoan.fulfilled(mockResponse, 'requestId', {
          item_barcode: 'ITEM001'
        })
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to renew loan'

      const nextState = circulationReducer(
        { ...initialState, loading: true },
        renewLoan.rejected(
          new Error(errorMessage),
          'requestId',
          {
            item_barcode: 'ITEM001'
          },
          errorMessage
        )
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })

    it('should show success toast with new due date when fulfilled', async () => {
      const mockResponse: RenewResponse = {
        loan_id: 'loan-123',
        item_id: 'item-123',
        user_id: 'user-123',
        previous_due_date: '2025-01-15T00:00:00Z',
        new_due_date: '2025-01-29T00:00:00Z',
        renewal_count: 1,
        max_renewals: 3
      }

      vi.mocked(circulationService.renewLoan).mockResolvedValueOnce(mockResponse)

      const store = configureStore({
        reducer: { circulation: circulationReducer }
      })

      await store.dispatch(
        renewLoan({
          item_barcode: 'ITEM001'
        })
      )

      expect(toast.success).toHaveBeenCalled()
      expect(vi.mocked(toast.success).mock.calls[0][0]).toContain('Loan renewed')
    })
  })

  describe('fetchLoans async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = circulationReducer(
        initialState,
        fetchLoans.pending('requestId', {})
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should set loans and meta when fulfilled', () => {
      const mockLoans: Loan[] = [
        {
          id: 'loan-1',
          user_id: 'user-123',
          item_id: 'item-123',
          loan_date: '2025-01-01T00:00:00Z',
          due_date: '2025-01-15T00:00:00Z',
          status: 'open',
          renewal_count: 0,
          max_renewals: 3,
          checkout_service_point_id: 'sp-1',
          created_date: '2025-01-01T00:00:00Z',
          tenant_id: 'default'
        },
        {
          id: 'loan-2',
          user_id: 'user-456',
          item_id: 'item-456',
          loan_date: '2025-01-02T00:00:00Z',
          due_date: '2025-01-16T00:00:00Z',
          status: 'open',
          renewal_count: 1,
          max_renewals: 3,
          checkout_service_point_id: 'sp-1',
          created_date: '2025-01-02T00:00:00Z',
          tenant_id: 'default'
        }
      ]

      const mockResponse: PaginatedLoansResponse = {
        data: mockLoans,
        meta: {
          page: 1,
          page_size: 20,
          total_items: 2,
          total_pages: 1
        }
      }

      const nextState = circulationReducer(
        { ...initialState, loading: true },
        fetchLoans.fulfilled(mockResponse, 'requestId', {})
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.loans).toEqual(mockLoans)
      expect(nextState.loansMeta).toEqual(mockResponse.meta)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to fetch loans'

      const nextState = circulationReducer(
        { ...initialState, loading: true },
        fetchLoans.rejected(new Error(errorMessage), 'requestId', {}, errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('fetchRequests async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = circulationReducer(
        initialState,
        fetchRequests.pending('requestId', {})
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should set requests and meta when fulfilled', () => {
      const mockRequests: Request[] = [
        {
          id: 'request-1',
          user_id: 'user-123',
          item_id: 'item-123',
          request_type: 'hold',
          request_date: '2025-01-01T00:00:00Z',
          status: 'open_not_yet_filled',
          position: 1,
          fulfillment_preference: 'Hold Shelf',
          created_date: '2025-01-01T00:00:00Z',
          tenant_id: 'default'
        },
        {
          id: 'request-2',
          user_id: 'user-456',
          item_id: 'item-456',
          request_type: 'recall',
          request_date: '2025-01-02T00:00:00Z',
          status: 'open_awaiting_pickup',
          position: 1,
          fulfillment_preference: 'Hold Shelf',
          created_date: '2025-01-02T00:00:00Z',
          tenant_id: 'default'
        }
      ]

      const mockResponse: PaginatedRequestsResponse = {
        data: mockRequests,
        meta: {
          page: 1,
          page_size: 20,
          total_items: 2,
          total_pages: 1
        }
      }

      const nextState = circulationReducer(
        { ...initialState, loading: true },
        fetchRequests.fulfilled(mockResponse, 'requestId', {})
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.requests).toEqual(mockRequests)
      expect(nextState.requestsMeta).toEqual(mockResponse.meta)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to fetch requests'

      const nextState = circulationReducer(
        { ...initialState, loading: true },
        fetchRequests.rejected(new Error(errorMessage), 'requestId', {}, errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('createRequest async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = circulationReducer(
        initialState,
        createRequest.pending('requestId', {
          user_id: 'user-123',
          item_id: 'item-123',
          request_type: 'hold'
        })
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should clear loading when fulfilled', () => {
      const mockRequest: Request = {
        id: 'request-123',
        user_id: 'user-123',
        item_id: 'item-123',
        request_type: 'hold',
        request_date: '2025-01-01T00:00:00Z',
        status: 'open_not_yet_filled',
        position: 1,
        fulfillment_preference: 'Hold Shelf',
        created_date: '2025-01-01T00:00:00Z',
        tenant_id: 'default'
      }

      const nextState = circulationReducer(
        { ...initialState, loading: true },
        createRequest.fulfilled(mockRequest, 'requestId', {
          user_id: 'user-123',
          item_id: 'item-123',
          request_type: 'hold'
        })
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to create request'

      const nextState = circulationReducer(
        { ...initialState, loading: true },
        createRequest.rejected(
          new Error(errorMessage),
          'requestId',
          {
            user_id: 'user-123',
            item_id: 'item-123',
            request_type: 'hold'
          },
          errorMessage
        )
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })

    it('should show success toast and dispatch fetchRequests when fulfilled', async () => {
      const mockRequest: Request = {
        id: 'request-123',
        user_id: 'user-123',
        item_id: 'item-123',
        request_type: 'hold',
        request_date: '2025-01-01T00:00:00Z',
        status: 'open_not_yet_filled',
        position: 1,
        fulfillment_preference: 'Hold Shelf',
        created_date: '2025-01-01T00:00:00Z',
        tenant_id: 'default'
      }

      const mockResponse: PaginatedRequestsResponse = {
        data: [],
        meta: {
          page: 1,
          page_size: 20,
          total_items: 0,
          total_pages: 0
        }
      }

      vi.mocked(circulationService.createRequest).mockResolvedValueOnce(mockRequest)
      vi.mocked(circulationService.fetchRequests).mockResolvedValueOnce(mockResponse)

      const store = configureStore({
        reducer: { circulation: circulationReducer }
      })

      await store.dispatch(
        createRequest({
          user_id: 'user-123',
          item_id: 'item-123',
          request_type: 'hold'
        })
      )

      expect(toast.success).toHaveBeenCalledWith('Request created successfully')
    })
  })

  describe('cancelRequest async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = circulationReducer(
        initialState,
        cancelRequest.pending('requestId', 'request-123')
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should clear loading when fulfilled', () => {
      const nextState = circulationReducer(
        { ...initialState, loading: true },
        cancelRequest.fulfilled('request-123', 'requestId', 'request-123')
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to cancel request'

      const nextState = circulationReducer(
        { ...initialState, loading: true },
        cancelRequest.rejected(new Error(errorMessage), 'requestId', 'request-123', errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })

    it('should show success toast and dispatch fetchRequests when fulfilled', async () => {
      const mockResponse: PaginatedRequestsResponse = {
        data: [],
        meta: {
          page: 1,
          page_size: 20,
          total_items: 0,
          total_pages: 0
        }
      }

      vi.mocked(circulationService.cancelRequest).mockResolvedValueOnce(undefined)
      vi.mocked(circulationService.fetchRequests).mockResolvedValueOnce(mockResponse)

      const store = configureStore({
        reducer: { circulation: circulationReducer }
      })

      await store.dispatch(cancelRequest('request-123'))

      expect(toast.success).toHaveBeenCalledWith('Request cancelled successfully')
    })
  })

  describe('initial state', () => {
    it('should return the initial state when no action is provided', () => {
      const state = circulationReducer(undefined, { type: 'unknown' })

      expect(state).toEqual(initialState)
    })

    it('should have correct default filter values', () => {
      const state = circulationReducer(undefined, { type: 'unknown' })

      expect(state.loansFilters.page).toBe(1)
      expect(state.loansFilters.page_size).toBe(20)
      expect(state.requestsFilters.page).toBe(1)
      expect(state.requestsFilters.page_size).toBe(20)
    })
  })

  describe('error handling', () => {
    it('should show toast error when fetchLoans fails', async () => {
      const errorMessage = 'Network error'
      vi.mocked(circulationService.fetchLoans).mockRejectedValueOnce({
        response: { data: { detail: errorMessage } }
      })

      const store = configureStore({
        reducer: { circulation: circulationReducer }
      })

      await store.dispatch(fetchLoans({}))

      expect(toast.error).toHaveBeenCalledWith(errorMessage)
    })

    it('should show toast error when fetchRequests fails', async () => {
      const errorMessage = 'Network error'
      vi.mocked(circulationService.fetchRequests).mockRejectedValueOnce({
        response: { data: { detail: errorMessage } }
      })

      const store = configureStore({
        reducer: { circulation: circulationReducer }
      })

      await store.dispatch(fetchRequests({}))

      expect(toast.error).toHaveBeenCalledWith(errorMessage)
    })

    it('should show toast error when checkOutItem fails', async () => {
      const errorMessage = 'Item already checked out'
      vi.mocked(circulationService.checkOutItem).mockRejectedValueOnce({
        response: { data: { detail: errorMessage } }
      })

      const store = configureStore({
        reducer: { circulation: circulationReducer }
      })

      await store.dispatch(
        checkOutItem({
          item_barcode: 'ITEM001',
          user_barcode: 'USER001',
          service_point_id: 'sp-1'
        })
      )

      expect(toast.error).toHaveBeenCalledWith(errorMessage)
    })
  })

  describe('complex state transitions', () => {
    it('should handle multiple filter updates correctly', () => {
      let state = circulationReducer(initialState, setLoansFilters({ user_id: 'user-123' }))
      expect(state.loansFilters.user_id).toBe('user-123')

      state = circulationReducer(state, setLoansFilters({ page: 2 }))
      expect(state.loansFilters.user_id).toBe('user-123')
      expect(state.loansFilters.page).toBe(2)

      state = circulationReducer(state, setLoansFilters({ status: 'overdue' }))
      expect(state.loansFilters.user_id).toBe('user-123')
      expect(state.loansFilters.page).toBe(2)
      expect(state.loansFilters.status).toBe('overdue')
    })

    it('should clear error after setting it', () => {
      const stateWithError = circulationReducer(
        initialState,
        fetchLoans.rejected(new Error('Error'), 'requestId', {}, 'Error')
      )

      expect(stateWithError.error).toBe('Error')

      const clearedState = circulationReducer(stateWithError, clearError())

      expect(clearedState.error).toBeNull()
    })

    it('should maintain other state when updating selectedLoan', () => {
      const stateWithData: CirculationState = {
        ...initialState,
        loans: [
          {
            id: 'loan-1',
            user_id: 'user-123',
            item_id: 'item-123',
            loan_date: '2025-01-01T00:00:00Z',
            due_date: '2025-01-15T00:00:00Z',
            status: 'open',
            renewal_count: 0,
            max_renewals: 3,
            checkout_service_point_id: 'sp-1',
            created_date: '2025-01-01T00:00:00Z',
            tenant_id: 'default'
          }
        ],
        loansMeta: {
          page: 1,
          page_size: 20,
          total_items: 1,
          total_pages: 1
        }
      }

      const mockLoan: Loan = {
        id: 'loan-2',
        user_id: 'user-456',
        item_id: 'item-456',
        loan_date: '2025-01-02T00:00:00Z',
        due_date: '2025-01-16T00:00:00Z',
        status: 'open',
        renewal_count: 0,
        max_renewals: 3,
        checkout_service_point_id: 'sp-1',
        created_date: '2025-01-02T00:00:00Z',
        tenant_id: 'default'
      }

      const nextState = circulationReducer(stateWithData, setSelectedLoan(mockLoan))

      expect(nextState.loans).toEqual(stateWithData.loans)
      expect(nextState.loansMeta).toEqual(stateWithData.loansMeta)
      expect(nextState.selectedLoan).toEqual(mockLoan)
    })
  })
})
