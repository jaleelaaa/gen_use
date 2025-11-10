import { describe, it, expect, beforeEach, vi } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import acquisitionsReducer, {
  setSelectedVendor,
  setVendorsFilters,
  setSelectedFund,
  setFundsFilters,
  setSelectedPurchaseOrder,
  setPurchaseOrdersFilters,
  setSelectedInvoice,
  setInvoicesFilters,
  clearError,
  fetchVendors,
  fetchVendorById,
  createVendor,
  updateVendor,
  deleteVendor,
  fetchFunds,
  createFund,
  updateFund,
  deleteFund,
  fetchPurchaseOrders,
  fetchPurchaseOrderById,
  createPurchaseOrder,
  updatePurchaseOrder,
  deletePurchaseOrder,
  fetchInvoices,
  fetchInvoiceById,
  createInvoice,
  updateInvoice,
  deleteInvoice
} from './acquisitionsSlice'
import type { AcquisitionsState } from './acquisitionsSlice'
import type {
  Vendor,
  VendorListItem,
  Fund,
  PurchaseOrder,
  PurchaseOrderListItem,
  Invoice,
  InvoiceListItem,
  PaginatedVendorsResponse,
  PaginatedFundsResponse,
  PaginatedPurchaseOrdersResponse,
  PaginatedInvoicesResponse
} from '../../types/acquisitions'
import * as acquisitionsService from '../../services/acquisitionsService'
import { toast } from 'react-toastify'

// Mock acquisitionsService
vi.mock('../../services/acquisitionsService', () => ({
  fetchVendors: vi.fn(),
  fetchVendorById: vi.fn(),
  createVendor: vi.fn(),
  updateVendor: vi.fn(),
  deleteVendor: vi.fn(),
  fetchFunds: vi.fn(),
  createFund: vi.fn(),
  updateFund: vi.fn(),
  deleteFund: vi.fn(),
  fetchPurchaseOrders: vi.fn(),
  fetchPurchaseOrderById: vi.fn(),
  createPurchaseOrder: vi.fn(),
  updatePurchaseOrder: vi.fn(),
  deletePurchaseOrder: vi.fn(),
  fetchInvoices: vi.fn(),
  fetchInvoiceById: vi.fn(),
  createInvoice: vi.fn(),
  updateInvoice: vi.fn(),
  deleteInvoice: vi.fn()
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

describe('acquisitionsSlice', () => {
  let initialState: AcquisitionsState

  beforeEach(() => {
    vi.clearAllMocks()

    initialState = {
      vendors: [],
      selectedVendor: null,
      vendorsMeta: null,
      vendorsFilters: { page: 1, page_size: 20 },

      funds: [],
      selectedFund: null,
      fundsMeta: null,
      fundsFilters: { page: 1, page_size: 20 },

      purchaseOrders: [],
      selectedPurchaseOrder: null,
      purchaseOrdersMeta: null,
      purchaseOrdersFilters: { page: 1, page_size: 20 },

      orderLines: [],
      orderLinesMeta: null,
      orderLinesFilters: { page: 1, page_size: 20 },

      invoices: [],
      selectedInvoice: null,
      invoicesMeta: null,
      invoicesFilters: { page: 1, page_size: 20 },

      loading: false,
      error: null
    }
  })

  describe('reducers', () => {
    describe('setSelectedVendor', () => {
      it('should set selected vendor when vendor provided', () => {
        const mockVendor: Vendor = {
          id: 'vendor-123',
          code: 'V001',
          name: 'Test Vendor',
          vendor_status: 'active',
          language: 'en',
          currency: 'USD',
          is_vendor: true,
          is_customer: false,
          contacts: [],
          addresses: [],
          created_at: '2025-01-01T00:00:00Z',
          updated_at: '2025-01-01T00:00:00Z'
        }

        const nextState = acquisitionsReducer(initialState, setSelectedVendor(mockVendor))

        expect(nextState.selectedVendor).toEqual(mockVendor)
      })

      it('should clear selected vendor when null provided', () => {
        const stateWithVendor: AcquisitionsState = {
          ...initialState,
          selectedVendor: {
            id: 'vendor-123',
            code: 'V001',
            name: 'Test Vendor',
            vendor_status: 'active',
            language: 'en',
            currency: 'USD',
            is_vendor: true,
            is_customer: false,
            contacts: [],
            addresses: [],
            created_at: '2025-01-01T00:00:00Z',
            updated_at: '2025-01-01T00:00:00Z'
          }
        }

        const nextState = acquisitionsReducer(stateWithVendor, setSelectedVendor(null))

        expect(nextState.selectedVendor).toBeNull()
      })
    })

    describe('setVendorsFilters', () => {
      it('should update vendors filters with new values', () => {
        const newFilters = {
          search: 'test',
          vendor_status: 'active' as const,
          page: 2
        }

        const nextState = acquisitionsReducer(initialState, setVendorsFilters(newFilters))

        expect(nextState.vendorsFilters).toEqual({
          page: 2,
          page_size: 20,
          search: 'test',
          vendor_status: 'active'
        })
      })

      it('should merge filters with existing filters', () => {
        const stateWithFilters: AcquisitionsState = {
          ...initialState,
          vendorsFilters: {
            page: 1,
            page_size: 20,
            search: 'existing'
          }
        }

        const newFilters = {
          page: 3,
          is_vendor: true
        }

        const nextState = acquisitionsReducer(stateWithFilters, setVendorsFilters(newFilters))

        expect(nextState.vendorsFilters).toEqual({
          page: 3,
          page_size: 20,
          search: 'existing',
          is_vendor: true
        })
      })
    })

    describe('setSelectedFund', () => {
      it('should set selected fund when fund provided', () => {
        const mockFund: Fund = {
          id: 'fund-123',
          code: 'F001',
          name: 'Test Fund',
          fund_status: 'active',
          allocated_amount: 10000,
          available_amount: 8000,
          expenditure_amount: 2000,
          encumbrance_amount: 0,
          currency: 'USD',
          created_at: '2025-01-01T00:00:00Z',
          updated_at: '2025-01-01T00:00:00Z'
        }

        const nextState = acquisitionsReducer(initialState, setSelectedFund(mockFund))

        expect(nextState.selectedFund).toEqual(mockFund)
      })

      it('should clear selected fund when null provided', () => {
        const stateWithFund: AcquisitionsState = {
          ...initialState,
          selectedFund: {
            id: 'fund-123',
            code: 'F001',
            name: 'Test Fund',
            fund_status: 'active',
            allocated_amount: 10000,
            available_amount: 8000,
            expenditure_amount: 2000,
            encumbrance_amount: 0,
            currency: 'USD',
            created_at: '2025-01-01T00:00:00Z',
            updated_at: '2025-01-01T00:00:00Z'
          }
        }

        const nextState = acquisitionsReducer(stateWithFund, setSelectedFund(null))

        expect(nextState.selectedFund).toBeNull()
      })
    })

    describe('setFundsFilters', () => {
      it('should update funds filters with new values', () => {
        const newFilters = {
          search: 'test',
          fund_status: 'active' as const,
          page: 2
        }

        const nextState = acquisitionsReducer(initialState, setFundsFilters(newFilters))

        expect(nextState.fundsFilters).toEqual({
          page: 2,
          page_size: 20,
          search: 'test',
          fund_status: 'active'
        })
      })
    })

    describe('setSelectedPurchaseOrder', () => {
      it('should set selected purchase order when PO provided', () => {
        const mockPO: PurchaseOrder = {
          id: 'po-123',
          po_number: 'PO-2025-001',
          vendor_id: 'vendor-123',
          vendor_name: 'Test Vendor',
          order_type: 'one_time',
          workflow_status: 'open',
          approved: false,
          total_items: 5,
          total_estimated_price: 1000,
          created_at: '2025-01-01T00:00:00Z',
          updated_at: '2025-01-01T00:00:00Z'
        }

        const nextState = acquisitionsReducer(initialState, setSelectedPurchaseOrder(mockPO))

        expect(nextState.selectedPurchaseOrder).toEqual(mockPO)
      })

      it('should clear selected purchase order when null provided', () => {
        const stateWithPO: AcquisitionsState = {
          ...initialState,
          selectedPurchaseOrder: {
            id: 'po-123',
            po_number: 'PO-2025-001',
            vendor_id: 'vendor-123',
            order_type: 'one_time',
            workflow_status: 'open',
            approved: false,
            total_items: 5,
            total_estimated_price: 1000,
            created_at: '2025-01-01T00:00:00Z',
            updated_at: '2025-01-01T00:00:00Z'
          }
        }

        const nextState = acquisitionsReducer(stateWithPO, setSelectedPurchaseOrder(null))

        expect(nextState.selectedPurchaseOrder).toBeNull()
      })
    })

    describe('setPurchaseOrdersFilters', () => {
      it('should update purchase orders filters with new values', () => {
        const newFilters = {
          search: 'test',
          workflow_status: 'open' as const,
          approved: true,
          page: 2
        }

        const nextState = acquisitionsReducer(initialState, setPurchaseOrdersFilters(newFilters))

        expect(nextState.purchaseOrdersFilters).toEqual({
          page: 2,
          page_size: 20,
          search: 'test',
          workflow_status: 'open',
          approved: true
        })
      })
    })

    describe('setSelectedInvoice', () => {
      it('should set selected invoice when invoice provided', () => {
        const mockInvoice: Invoice = {
          id: 'invoice-123',
          invoice_number: 'INV-2025-001',
          vendor_id: 'vendor-123',
          vendor_name: 'Test Vendor',
          invoice_date: '2025-01-15',
          payment_due_date: '2025-02-15',
          status: 'open',
          total_amount: 1000,
          created_at: '2025-01-01T00:00:00Z',
          updated_at: '2025-01-01T00:00:00Z'
        }

        const nextState = acquisitionsReducer(initialState, setSelectedInvoice(mockInvoice))

        expect(nextState.selectedInvoice).toEqual(mockInvoice)
      })

      it('should clear selected invoice when null provided', () => {
        const stateWithInvoice: AcquisitionsState = {
          ...initialState,
          selectedInvoice: {
            id: 'invoice-123',
            invoice_number: 'INV-2025-001',
            vendor_id: 'vendor-123',
            invoice_date: '2025-01-15',
            status: 'open',
            total_amount: 1000,
            created_at: '2025-01-01T00:00:00Z',
            updated_at: '2025-01-01T00:00:00Z'
          }
        }

        const nextState = acquisitionsReducer(stateWithInvoice, setSelectedInvoice(null))

        expect(nextState.selectedInvoice).toBeNull()
      })
    })

    describe('setInvoicesFilters', () => {
      it('should update invoices filters with new values', () => {
        const newFilters = {
          search: 'test',
          status: 'open' as const,
          page: 2
        }

        const nextState = acquisitionsReducer(initialState, setInvoicesFilters(newFilters))

        expect(nextState.invoicesFilters).toEqual({
          page: 2,
          page_size: 20,
          search: 'test',
          status: 'open'
        })
      })
    })

    describe('clearError', () => {
      it('should clear error message', () => {
        const stateWithError: AcquisitionsState = {
          ...initialState,
          error: 'Some error occurred'
        }

        const nextState = acquisitionsReducer(stateWithError, clearError())

        expect(nextState.error).toBeNull()
      })
    })
  })

  describe('fetchVendors async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = acquisitionsReducer(
        initialState,
        fetchVendors.pending('requestId', {})
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should set vendors and meta when fulfilled', () => {
      const mockVendors: VendorListItem[] = [
        {
          id: 'vendor-1',
          code: 'V001',
          name: 'Vendor One',
          vendor_status: 'active',
          is_vendor: true,
          is_customer: false,
          created_at: '2025-01-01T00:00:00Z'
        },
        {
          id: 'vendor-2',
          code: 'V002',
          name: 'Vendor Two',
          vendor_status: 'active',
          is_vendor: true,
          is_customer: false,
          created_at: '2025-01-02T00:00:00Z'
        }
      ]

      const mockResponse: PaginatedVendorsResponse = {
        data: mockVendors,
        meta: {
          page: 1,
          page_size: 20,
          total_items: 2,
          total_pages: 1
        }
      }

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        fetchVendors.fulfilled(mockResponse, 'requestId', {})
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.vendors).toEqual(mockVendors)
      expect(nextState.vendorsMeta).toEqual(mockResponse.meta)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to fetch vendors'

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        fetchVendors.rejected(new Error(errorMessage), 'requestId', {}, errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('fetchVendorById async thunk', () => {
    it('should set selectedVendor when fulfilled', () => {
      const mockVendor: Vendor = {
        id: 'vendor-123',
        code: 'V001',
        name: 'Test Vendor',
        vendor_status: 'active',
        language: 'en',
        currency: 'USD',
        is_vendor: true,
        is_customer: false,
        contacts: [],
        addresses: [],
        created_at: '2025-01-01T00:00:00Z',
        updated_at: '2025-01-01T00:00:00Z'
      }

      const nextState = acquisitionsReducer(
        initialState,
        fetchVendorById.fulfilled(mockVendor, 'requestId', 'vendor-123')
      )

      expect(nextState.selectedVendor).toEqual(mockVendor)
    })
  })

  describe('createVendor async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = acquisitionsReducer(
        initialState,
        createVendor.pending('requestId', {})
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should clear loading when fulfilled', () => {
      const mockVendor: Vendor = {
        id: 'vendor-new',
        code: 'V003',
        name: 'New Vendor',
        vendor_status: 'active',
        language: 'en',
        currency: 'USD',
        is_vendor: true,
        is_customer: false,
        contacts: [],
        addresses: [],
        created_at: '2025-01-03T00:00:00Z',
        updated_at: '2025-01-03T00:00:00Z'
      }

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        createVendor.fulfilled(mockVendor, 'requestId', {})
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to create vendor'

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        createVendor.rejected(new Error(errorMessage), 'requestId', {}, errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })

    it('should show toast success when vendor created', async () => {
      const mockVendor: Vendor = {
        id: 'vendor-new',
        code: 'V003',
        name: 'New Vendor',
        vendor_status: 'active',
        language: 'en',
        currency: 'USD',
        is_vendor: true,
        is_customer: false,
        contacts: [],
        addresses: [],
        created_at: '2025-01-03T00:00:00Z',
        updated_at: '2025-01-03T00:00:00Z'
      }

      const mockResponse: PaginatedVendorsResponse = {
        data: [],
        meta: {
          page: 1,
          page_size: 20,
          total_items: 0,
          total_pages: 0
        }
      }

      vi.mocked(acquisitionsService.createVendor).mockResolvedValueOnce(mockVendor)
      vi.mocked(acquisitionsService.fetchVendors).mockResolvedValueOnce(mockResponse)

      const store = configureStore({
        reducer: { acquisitions: acquisitionsReducer }
      })

      await store.dispatch(createVendor({}))

      expect(toast.success).toHaveBeenCalledWith('Vendor created successfully')
    })
  })

  describe('updateVendor async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = acquisitionsReducer(
        initialState,
        updateVendor.pending('requestId', { vendorId: 'vendor-123', vendorData: {} })
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should clear loading when fulfilled', () => {
      const mockVendor: Vendor = {
        id: 'vendor-123',
        code: 'V001',
        name: 'Updated Vendor',
        vendor_status: 'active',
        language: 'en',
        currency: 'USD',
        is_vendor: true,
        is_customer: false,
        contacts: [],
        addresses: [],
        created_at: '2025-01-01T00:00:00Z',
        updated_at: '2025-01-04T00:00:00Z'
      }

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        updateVendor.fulfilled(mockVendor, 'requestId', { vendorId: 'vendor-123', vendorData: {} })
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to update vendor'

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        updateVendor.rejected(
          new Error(errorMessage),
          'requestId',
          { vendorId: 'vendor-123', vendorData: {} },
          errorMessage
        )
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('deleteVendor async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = acquisitionsReducer(
        initialState,
        deleteVendor.pending('requestId', 'vendor-123')
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should clear loading when fulfilled', () => {
      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        deleteVendor.fulfilled('vendor-123', 'requestId', 'vendor-123')
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to delete vendor'

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        deleteVendor.rejected(new Error(errorMessage), 'requestId', 'vendor-123', errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('fetchFunds async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = acquisitionsReducer(
        initialState,
        fetchFunds.pending('requestId', {})
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should set funds and meta when fulfilled', () => {
      const mockFunds: Fund[] = [
        {
          id: 'fund-1',
          code: 'F001',
          name: 'Fund One',
          fund_status: 'active',
          allocated_amount: 10000,
          available_amount: 8000,
          expenditure_amount: 2000,
          encumbrance_amount: 0,
          currency: 'USD',
          created_at: '2025-01-01T00:00:00Z',
          updated_at: '2025-01-01T00:00:00Z'
        }
      ]

      const mockResponse: PaginatedFundsResponse = {
        data: mockFunds,
        meta: {
          page: 1,
          page_size: 20,
          total_items: 1,
          total_pages: 1
        }
      }

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        fetchFunds.fulfilled(mockResponse, 'requestId', {})
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.funds).toEqual(mockFunds)
      expect(nextState.fundsMeta).toEqual(mockResponse.meta)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to fetch funds'

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        fetchFunds.rejected(new Error(errorMessage), 'requestId', {}, errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('createFund async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = acquisitionsReducer(
        initialState,
        createFund.pending('requestId', {})
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should clear loading when fulfilled', () => {
      const mockFund: Fund = {
        id: 'fund-new',
        code: 'F002',
        name: 'New Fund',
        fund_status: 'active',
        allocated_amount: 5000,
        available_amount: 5000,
        expenditure_amount: 0,
        encumbrance_amount: 0,
        currency: 'USD',
        created_at: '2025-01-03T00:00:00Z',
        updated_at: '2025-01-03T00:00:00Z'
      }

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        createFund.fulfilled(mockFund, 'requestId', {})
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to create fund'

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        createFund.rejected(new Error(errorMessage), 'requestId', {}, errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('updateFund async thunk', () => {
    it('should handle update fund pending state', () => {
      const nextState = acquisitionsReducer(
        initialState,
        updateFund.pending('requestId', { fundId: 'fund-123', fundData: {} })
      )

      expect(nextState.loading).toBe(false) // updateFund doesn't have pending handler
    })
  })

  describe('deleteFund async thunk', () => {
    it('should handle delete fund pending state', () => {
      const nextState = acquisitionsReducer(
        initialState,
        deleteFund.pending('requestId', 'fund-123')
      )

      expect(nextState.loading).toBe(false) // deleteFund doesn't have pending handler
    })
  })

  describe('fetchPurchaseOrders async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = acquisitionsReducer(
        initialState,
        fetchPurchaseOrders.pending('requestId', {})
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should set purchase orders and meta when fulfilled', () => {
      const mockPOs: PurchaseOrderListItem[] = [
        {
          id: 'po-1',
          po_number: 'PO-2025-001',
          vendor_id: 'vendor-1',
          vendor_name: 'Vendor One',
          order_type: 'one_time',
          workflow_status: 'open',
          approved: false,
          total_items: 5,
          total_estimated_price: 1000,
          created_at: '2025-01-01T00:00:00Z'
        }
      ]

      const mockResponse: PaginatedPurchaseOrdersResponse = {
        data: mockPOs,
        meta: {
          page: 1,
          page_size: 20,
          total_items: 1,
          total_pages: 1
        }
      }

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        fetchPurchaseOrders.fulfilled(mockResponse, 'requestId', {})
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.purchaseOrders).toEqual(mockPOs)
      expect(nextState.purchaseOrdersMeta).toEqual(mockResponse.meta)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to fetch purchase orders'

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        fetchPurchaseOrders.rejected(new Error(errorMessage), 'requestId', {}, errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('fetchPurchaseOrderById async thunk', () => {
    it('should set selectedPurchaseOrder when fulfilled', () => {
      const mockPO: PurchaseOrder = {
        id: 'po-123',
        po_number: 'PO-2025-001',
        vendor_id: 'vendor-123',
        vendor_name: 'Test Vendor',
        order_type: 'one_time',
        workflow_status: 'open',
        approved: false,
        total_items: 5,
        total_estimated_price: 1000,
        created_at: '2025-01-01T00:00:00Z',
        updated_at: '2025-01-01T00:00:00Z'
      }

      const nextState = acquisitionsReducer(
        initialState,
        fetchPurchaseOrderById.fulfilled(mockPO, 'requestId', 'po-123')
      )

      expect(nextState.selectedPurchaseOrder).toEqual(mockPO)
    })
  })

  describe('createPurchaseOrder async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = acquisitionsReducer(
        initialState,
        createPurchaseOrder.pending('requestId', {})
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should clear loading when fulfilled', () => {
      const mockPO: PurchaseOrder = {
        id: 'po-new',
        po_number: 'PO-2025-002',
        vendor_id: 'vendor-123',
        order_type: 'one_time',
        workflow_status: 'pending',
        approved: false,
        total_items: 0,
        total_estimated_price: 0,
        created_at: '2025-01-03T00:00:00Z',
        updated_at: '2025-01-03T00:00:00Z'
      }

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        createPurchaseOrder.fulfilled(mockPO, 'requestId', {})
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to create purchase order'

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        createPurchaseOrder.rejected(new Error(errorMessage), 'requestId', {}, errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('updatePurchaseOrder async thunk', () => {
    it('should handle update purchase order correctly', () => {
      const nextState = acquisitionsReducer(
        initialState,
        updatePurchaseOrder.pending('requestId', { poId: 'po-123', poData: {} })
      )

      expect(nextState.loading).toBe(false) // updatePurchaseOrder doesn't have pending handler
    })
  })

  describe('deletePurchaseOrder async thunk', () => {
    it('should handle delete purchase order correctly', () => {
      const nextState = acquisitionsReducer(
        initialState,
        deletePurchaseOrder.pending('requestId', 'po-123')
      )

      expect(nextState.loading).toBe(false) // deletePurchaseOrder doesn't have pending handler
    })
  })

  describe('fetchInvoices async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = acquisitionsReducer(
        initialState,
        fetchInvoices.pending('requestId', {})
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should set invoices and meta when fulfilled', () => {
      const mockInvoices: InvoiceListItem[] = [
        {
          id: 'invoice-1',
          invoice_number: 'INV-2025-001',
          vendor_id: 'vendor-1',
          vendor_name: 'Vendor One',
          invoice_date: '2025-01-15',
          payment_due_date: '2025-02-15',
          status: 'open',
          total_amount: 1000,
          created_at: '2025-01-01T00:00:00Z'
        }
      ]

      const mockResponse: PaginatedInvoicesResponse = {
        data: mockInvoices,
        meta: {
          page: 1,
          page_size: 20,
          total_items: 1,
          total_pages: 1
        }
      }

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        fetchInvoices.fulfilled(mockResponse, 'requestId', {})
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.invoices).toEqual(mockInvoices)
      expect(nextState.invoicesMeta).toEqual(mockResponse.meta)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to fetch invoices'

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        fetchInvoices.rejected(new Error(errorMessage), 'requestId', {}, errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('fetchInvoiceById async thunk', () => {
    it('should set selectedInvoice when fulfilled', () => {
      const mockInvoice: Invoice = {
        id: 'invoice-123',
        invoice_number: 'INV-2025-001',
        vendor_id: 'vendor-123',
        vendor_name: 'Test Vendor',
        invoice_date: '2025-01-15',
        payment_due_date: '2025-02-15',
        status: 'open',
        total_amount: 1000,
        created_at: '2025-01-01T00:00:00Z',
        updated_at: '2025-01-01T00:00:00Z'
      }

      const nextState = acquisitionsReducer(
        initialState,
        fetchInvoiceById.fulfilled(mockInvoice, 'requestId', 'invoice-123')
      )

      expect(nextState.selectedInvoice).toEqual(mockInvoice)
    })
  })

  describe('createInvoice async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = acquisitionsReducer(
        initialState,
        createInvoice.pending('requestId', {})
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should clear loading when fulfilled', () => {
      const mockInvoice: Invoice = {
        id: 'invoice-new',
        invoice_number: 'INV-2025-002',
        vendor_id: 'vendor-123',
        invoice_date: '2025-01-20',
        status: 'open',
        total_amount: 500,
        created_at: '2025-01-03T00:00:00Z',
        updated_at: '2025-01-03T00:00:00Z'
      }

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        createInvoice.fulfilled(mockInvoice, 'requestId', {})
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to create invoice'

      const nextState = acquisitionsReducer(
        { ...initialState, loading: true },
        createInvoice.rejected(new Error(errorMessage), 'requestId', {}, errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('updateInvoice async thunk', () => {
    it('should handle update invoice correctly', () => {
      const nextState = acquisitionsReducer(
        initialState,
        updateInvoice.pending('requestId', { invoiceId: 'invoice-123', invoiceData: {} })
      )

      expect(nextState.loading).toBe(false) // updateInvoice doesn't have pending handler
    })
  })

  describe('deleteInvoice async thunk', () => {
    it('should handle delete invoice correctly', () => {
      const nextState = acquisitionsReducer(
        initialState,
        deleteInvoice.pending('requestId', 'invoice-123')
      )

      expect(nextState.loading).toBe(false) // deleteInvoice doesn't have pending handler
    })
  })

  describe('initial state', () => {
    it('should return the initial state when no action is provided', () => {
      const state = acquisitionsReducer(undefined, { type: 'unknown' })

      expect(state).toEqual(initialState)
    })

    it('should have correct default filter values', () => {
      const state = acquisitionsReducer(undefined, { type: 'unknown' })

      expect(state.vendorsFilters.page).toBe(1)
      expect(state.vendorsFilters.page_size).toBe(20)
      expect(state.fundsFilters.page).toBe(1)
      expect(state.fundsFilters.page_size).toBe(20)
      expect(state.purchaseOrdersFilters.page).toBe(1)
      expect(state.purchaseOrdersFilters.page_size).toBe(20)
      expect(state.invoicesFilters.page).toBe(1)
      expect(state.invoicesFilters.page_size).toBe(20)
    })
  })

  describe('error handling', () => {
    it('should show toast error when fetchVendors fails', async () => {
      const errorMessage = 'Network error'
      vi.mocked(acquisitionsService.fetchVendors).mockRejectedValueOnce({
        response: { data: { detail: errorMessage } }
      })

      const store = configureStore({
        reducer: { acquisitions: acquisitionsReducer }
      })

      await store.dispatch(fetchVendors({}))

      expect(toast.error).toHaveBeenCalledWith(errorMessage)
    })

    it('should show toast success when updateVendor succeeds', async () => {
      const mockVendor: Vendor = {
        id: 'vendor-123',
        code: 'V001',
        name: 'Updated Vendor',
        vendor_status: 'active',
        language: 'en',
        currency: 'USD',
        is_vendor: true,
        is_customer: false,
        contacts: [],
        addresses: [],
        created_at: '2025-01-01T00:00:00Z',
        updated_at: '2025-01-04T00:00:00Z'
      }

      const mockResponse: PaginatedVendorsResponse = {
        data: [],
        meta: {
          page: 1,
          page_size: 20,
          total_items: 0,
          total_pages: 0
        }
      }

      vi.mocked(acquisitionsService.updateVendor).mockResolvedValueOnce(mockVendor)
      vi.mocked(acquisitionsService.fetchVendors).mockResolvedValueOnce(mockResponse)

      const store = configureStore({
        reducer: { acquisitions: acquisitionsReducer }
      })

      await store.dispatch(updateVendor({ vendorId: 'vendor-123', vendorData: {} }))

      expect(toast.success).toHaveBeenCalledWith('Vendor updated successfully')
    })

    it('should show toast success when deleteVendor succeeds', async () => {
      const mockResponse: PaginatedVendorsResponse = {
        data: [],
        meta: {
          page: 1,
          page_size: 20,
          total_items: 0,
          total_pages: 0
        }
      }

      vi.mocked(acquisitionsService.deleteVendor).mockResolvedValueOnce(undefined)
      vi.mocked(acquisitionsService.fetchVendors).mockResolvedValueOnce(mockResponse)

      const store = configureStore({
        reducer: { acquisitions: acquisitionsReducer }
      })

      await store.dispatch(deleteVendor('vendor-123'))

      expect(toast.success).toHaveBeenCalledWith('Vendor deleted successfully')
    })
  })

  describe('complex state transitions', () => {
    it('should handle multiple filter updates correctly', () => {
      let state = acquisitionsReducer(initialState, setVendorsFilters({ search: 'test' }))
      expect(state.vendorsFilters.search).toBe('test')

      state = acquisitionsReducer(state, setVendorsFilters({ page: 2 }))
      expect(state.vendorsFilters.search).toBe('test')
      expect(state.vendorsFilters.page).toBe(2)

      state = acquisitionsReducer(state, setVendorsFilters({ vendor_status: 'active' }))
      expect(state.vendorsFilters.search).toBe('test')
      expect(state.vendorsFilters.page).toBe(2)
      expect(state.vendorsFilters.vendor_status).toBe('active')
    })

    it('should clear error after setting it', () => {
      const stateWithError = acquisitionsReducer(
        initialState,
        fetchVendors.rejected(new Error('Error'), 'requestId', {}, 'Error')
      )

      expect(stateWithError.error).toBe('Error')

      const clearedState = acquisitionsReducer(stateWithError, clearError())

      expect(clearedState.error).toBeNull()
    })

    it('should maintain other state when updating selectedVendor', () => {
      const stateWithData: AcquisitionsState = {
        ...initialState,
        vendors: [
          {
            id: 'vendor-1',
            code: 'V001',
            name: 'Vendor One',
            vendor_status: 'active',
            is_vendor: true,
            is_customer: false,
            created_at: '2025-01-01T00:00:00Z'
          }
        ],
        vendorsMeta: {
          page: 1,
          page_size: 20,
          total_items: 1,
          total_pages: 1
        }
      }

      const mockVendor: Vendor = {
        id: 'vendor-2',
        code: 'V002',
        name: 'Vendor Two',
        vendor_status: 'active',
        language: 'en',
        currency: 'USD',
        is_vendor: true,
        is_customer: false,
        contacts: [],
        addresses: [],
        created_at: '2025-01-02T00:00:00Z',
        updated_at: '2025-01-02T00:00:00Z'
      }

      const nextState = acquisitionsReducer(stateWithData, setSelectedVendor(mockVendor))

      expect(nextState.vendors).toEqual(stateWithData.vendors)
      expect(nextState.vendorsMeta).toEqual(stateWithData.vendorsMeta)
      expect(nextState.selectedVendor).toEqual(mockVendor)
    })
  })
})
