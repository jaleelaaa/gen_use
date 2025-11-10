import { describe, it, expect, beforeEach, vi } from 'vitest'
import inventoryReducer, {
  setSelectedInstance,
  setFilters,
  clearError,
  fetchInstances,
  fetchInstanceById,
  createInstance,
  updateInstance,
  deleteInstance
} from './inventorySlice'
import type { InventoryState } from './inventorySlice'
import type { Instance, InstanceCreate, InstanceUpdate, PaginationMeta } from '../../types/inventory'
import api from '../../services/api'

// Mock api
vi.mock('../../services/api', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn()
  }
}))

describe('inventorySlice', () => {
  let initialState: InventoryState

  beforeEach(() => {
    vi.clearAllMocks()

    initialState = {
      instances: [],
      selectedInstance: null,
      loading: false,
      error: null,
      meta: null,
      filters: {
        page: 1,
        page_size: 20,
        q: undefined
      }
    }
  })

  describe('reducers', () => {
    describe('setSelectedInstance', () => {
      it('should set selected instance when instance provided', () => {
        const mockInstance: Instance = {
          id: 'instance-123',
          title: 'Test Book',
          subtitle: 'A Test Subtitle',
          instance_type_id: 'type-1',
          contributors: [
            {
              name: 'John Doe',
              contributor_type_id: 'author-type',
              primary: true
            }
          ],
          subjects: ['Technology', 'Science'],
          languages: ['en'],
          tags: ['fiction'],
          tenant_id: 'default'
        }

        const nextState = inventoryReducer(initialState, setSelectedInstance(mockInstance))

        expect(nextState.selectedInstance).toEqual(mockInstance)
      })

      it('should clear selected instance when null provided', () => {
        const stateWithInstance: InventoryState = {
          ...initialState,
          selectedInstance: {
            id: 'instance-123',
            title: 'Test Book',
            instance_type_id: 'type-1',
            tenant_id: 'default'
          }
        }

        const nextState = inventoryReducer(stateWithInstance, setSelectedInstance(null))

        expect(nextState.selectedInstance).toBeNull()
      })
    })

    describe('setFilters', () => {
      it('should update filters with new values', () => {
        const newFilters = {
          page: 2,
          page_size: 50,
          q: 'javascript'
        }

        const nextState = inventoryReducer(initialState, setFilters(newFilters))

        expect(nextState.filters).toEqual(newFilters)
      })

      it('should replace filters with new filters', () => {
        const stateWithFilters: InventoryState = {
          ...initialState,
          filters: {
            page: 1,
            page_size: 20,
            q: 'existing'
          }
        }

        const newFilters = {
          page: 3
        }

        const nextState = inventoryReducer(stateWithFilters, setFilters(newFilters))

        expect(nextState.filters).toEqual(newFilters)
      })

      it('should handle empty filters object', () => {
        const nextState = inventoryReducer(initialState, setFilters({}))

        expect(nextState.filters).toEqual({})
      })
    })

    describe('clearError', () => {
      it('should clear error message', () => {
        const stateWithError: InventoryState = {
          ...initialState,
          error: 'Some error occurred'
        }

        const nextState = inventoryReducer(stateWithError, clearError())

        expect(nextState.error).toBeNull()
      })

      it('should not affect other state properties', () => {
        const stateWithError: InventoryState = {
          ...initialState,
          error: 'Some error occurred',
          loading: true,
          instances: [
            {
              id: 'instance-1',
              title: 'Book 1',
              instance_type_id: 'type-1'
            }
          ]
        }

        const nextState = inventoryReducer(stateWithError, clearError())

        expect(nextState.error).toBeNull()
        expect(nextState.loading).toBe(true)
        expect(nextState.instances).toEqual(stateWithError.instances)
      })
    })
  })

  describe('fetchInstances async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = inventoryReducer(
        initialState,
        fetchInstances.pending('requestId', {})
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should set instances and meta when fulfilled', () => {
      const mockInstances: Instance[] = [
        {
          id: 'instance-1',
          title: 'JavaScript: The Good Parts',
          subtitle: 'A comprehensive guide',
          instance_type_id: 'type-1',
          contributors: [{ name: 'Douglas Crockford', contributor_type_id: 'author' }],
          subjects: ['Programming'],
          languages: ['en']
        },
        {
          id: 'instance-2',
          title: 'Clean Code',
          instance_type_id: 'type-1',
          contributors: [{ name: 'Robert Martin', contributor_type_id: 'author' }],
          subjects: ['Software Engineering'],
          languages: ['en']
        }
      ]

      const mockMeta: PaginationMeta = {
        page: 1,
        page_size: 20,
        total_items: 2,
        total_pages: 1
      }

      const mockResponse = {
        data: mockInstances,
        meta: mockMeta
      }

      const nextState = inventoryReducer(
        { ...initialState, loading: true },
        fetchInstances.fulfilled(mockResponse, 'requestId', {})
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.instances).toEqual(mockInstances)
      expect(nextState.meta).toEqual(mockMeta)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to fetch instances'

      const nextState = inventoryReducer(
        { ...initialState, loading: true },
        fetchInstances.rejected(new Error(errorMessage), 'requestId', {})
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })

    it('should use default error message when no error message provided', () => {
      const error = new Error()
      error.message = ''

      const nextState = inventoryReducer(
        { ...initialState, loading: true },
        fetchInstances.rejected(error, 'requestId', {})
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe('Failed to fetch instances')
    })
  })

  describe('fetchInstanceById async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = inventoryReducer(
        initialState,
        fetchInstanceById.pending('requestId', 'instance-123')
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should set selectedInstance when fulfilled', () => {
      const mockInstance: Instance = {
        id: 'instance-123',
        title: 'Test Book',
        subtitle: 'A detailed description',
        edition: '2nd Edition',
        instance_type_id: 'type-1',
        contributors: [
          {
            name: 'Jane Smith',
            contributor_type_id: 'author',
            primary: true
          }
        ],
        subjects: ['Science', 'Technology'],
        classifications: [
          {
            classification_number: '004.5',
            classification_type_id: 'dewey'
          }
        ],
        languages: ['en', 'es'],
        notes: [
          {
            note: 'First edition published in 2020',
            note_type: 'general'
          }
        ],
        tags: ['bestseller'],
        tenant_id: 'default'
      }

      const nextState = inventoryReducer(
        { ...initialState, loading: true },
        fetchInstanceById.fulfilled(mockInstance, 'requestId', 'instance-123')
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.selectedInstance).toEqual(mockInstance)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to fetch instance'

      const nextState = inventoryReducer(
        { ...initialState, loading: true },
        fetchInstanceById.rejected(new Error(errorMessage), 'requestId', 'instance-123')
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })

    it('should use default error message when no error message provided', () => {
      const error = new Error()
      error.message = ''

      const nextState = inventoryReducer(
        { ...initialState, loading: true },
        fetchInstanceById.rejected(error, 'requestId', 'instance-123')
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe('Failed to fetch instance')
    })
  })

  describe('createInstance async thunk', () => {
    it('should set loading to true when pending', () => {
      const mockInstanceData: InstanceCreate = {
        title: 'New Book',
        instance_type_id: 'type-1'
      }

      const nextState = inventoryReducer(
        initialState,
        createInstance.pending('requestId', mockInstanceData)
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should add new instance to the beginning of instances array when fulfilled', () => {
      const existingInstances: Instance[] = [
        {
          id: 'instance-1',
          title: 'Existing Book',
          instance_type_id: 'type-1'
        }
      ]

      const stateWithInstances: InventoryState = {
        ...initialState,
        instances: existingInstances,
        loading: true
      }

      const newInstance: Instance = {
        id: 'instance-new',
        title: 'New Book',
        subtitle: 'Subtitle',
        instance_type_id: 'type-1',
        contributors: [
          {
            name: 'New Author',
            contributor_type_id: 'author'
          }
        ],
        tenant_id: 'default'
      }

      const nextState = inventoryReducer(
        stateWithInstances,
        createInstance.fulfilled(newInstance, 'requestId', { title: 'New Book', instance_type_id: 'type-1' })
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.instances).toHaveLength(2)
      expect(nextState.instances[0]).toEqual(newInstance)
      expect(nextState.instances[1]).toEqual(existingInstances[0])
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to create instance'

      const nextState = inventoryReducer(
        { ...initialState, loading: true },
        createInstance.rejected(
          new Error(errorMessage),
          'requestId',
          { title: 'New Book', instance_type_id: 'type-1' }
        )
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })

    it('should use default error message when no error message provided', () => {
      const error = new Error()
      error.message = ''

      const nextState = inventoryReducer(
        { ...initialState, loading: true },
        createInstance.rejected(error, 'requestId', { title: 'New Book', instance_type_id: 'type-1' })
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe('Failed to create instance')
    })
  })

  describe('updateInstance async thunk', () => {
    it('should set loading to true when pending', () => {
      const updatePayload = {
        instanceId: 'instance-123',
        instanceData: { title: 'Updated Title' }
      }

      const nextState = inventoryReducer(
        initialState,
        updateInstance.pending('requestId', updatePayload)
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should update instance in instances array when fulfilled', () => {
      const existingInstances: Instance[] = [
        {
          id: 'instance-1',
          title: 'Book 1',
          instance_type_id: 'type-1'
        },
        {
          id: 'instance-2',
          title: 'Book 2',
          instance_type_id: 'type-1'
        },
        {
          id: 'instance-3',
          title: 'Book 3',
          instance_type_id: 'type-1'
        }
      ]

      const stateWithInstances: InventoryState = {
        ...initialState,
        instances: existingInstances,
        loading: true
      }

      const updatedInstance: Instance = {
        id: 'instance-2',
        title: 'Updated Book 2',
        subtitle: 'New subtitle',
        instance_type_id: 'type-1',
        edition: '3rd Edition'
      }

      const nextState = inventoryReducer(
        stateWithInstances,
        updateInstance.fulfilled(
          updatedInstance,
          'requestId',
          { instanceId: 'instance-2', instanceData: { title: 'Updated Book 2' } }
        )
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.instances).toHaveLength(3)
      expect(nextState.instances[1]).toEqual(updatedInstance)
      expect(nextState.instances[0]).toEqual(existingInstances[0])
      expect(nextState.instances[2]).toEqual(existingInstances[2])
      expect(nextState.error).toBeNull()
    })

    it('should update selectedInstance if it matches the updated instance', () => {
      const selectedInstance: Instance = {
        id: 'instance-2',
        title: 'Book 2',
        instance_type_id: 'type-1'
      }

      const stateWithSelected: InventoryState = {
        ...initialState,
        instances: [selectedInstance],
        selectedInstance: selectedInstance,
        loading: true
      }

      const updatedInstance: Instance = {
        id: 'instance-2',
        title: 'Updated Book 2',
        instance_type_id: 'type-1'
      }

      const nextState = inventoryReducer(
        stateWithSelected,
        updateInstance.fulfilled(
          updatedInstance,
          'requestId',
          { instanceId: 'instance-2', instanceData: { title: 'Updated Book 2' } }
        )
      )

      expect(nextState.selectedInstance).toEqual(updatedInstance)
      expect(nextState.instances[0]).toEqual(updatedInstance)
    })

    it('should not update selectedInstance if it does not match the updated instance', () => {
      const selectedInstance: Instance = {
        id: 'instance-1',
        title: 'Book 1',
        instance_type_id: 'type-1'
      }

      const instanceToUpdate: Instance = {
        id: 'instance-2',
        title: 'Book 2',
        instance_type_id: 'type-1'
      }

      const stateWithSelected: InventoryState = {
        ...initialState,
        instances: [selectedInstance, instanceToUpdate],
        selectedInstance: selectedInstance,
        loading: true
      }

      const updatedInstance: Instance = {
        id: 'instance-2',
        title: 'Updated Book 2',
        instance_type_id: 'type-1'
      }

      const nextState = inventoryReducer(
        stateWithSelected,
        updateInstance.fulfilled(
          updatedInstance,
          'requestId',
          { instanceId: 'instance-2', instanceData: { title: 'Updated Book 2' } }
        )
      )

      expect(nextState.selectedInstance).toEqual(selectedInstance)
      expect(nextState.instances[1]).toEqual(updatedInstance)
    })

    it('should handle updating instance not in the array', () => {
      const existingInstances: Instance[] = [
        {
          id: 'instance-1',
          title: 'Book 1',
          instance_type_id: 'type-1'
        }
      ]

      const stateWithInstances: InventoryState = {
        ...initialState,
        instances: existingInstances,
        loading: true
      }

      const updatedInstance: Instance = {
        id: 'instance-999',
        title: 'Non-existent Book',
        instance_type_id: 'type-1'
      }

      const nextState = inventoryReducer(
        stateWithInstances,
        updateInstance.fulfilled(
          updatedInstance,
          'requestId',
          { instanceId: 'instance-999', instanceData: { title: 'Non-existent Book' } }
        )
      )

      expect(nextState.instances).toEqual(existingInstances)
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to update instance'

      const nextState = inventoryReducer(
        { ...initialState, loading: true },
        updateInstance.rejected(
          new Error(errorMessage),
          'requestId',
          { instanceId: 'instance-123', instanceData: { title: 'Updated' } }
        )
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })

    it('should use default error message when no error message provided', () => {
      const error = new Error()
      error.message = ''

      const nextState = inventoryReducer(
        { ...initialState, loading: true },
        updateInstance.rejected(
          error,
          'requestId',
          { instanceId: 'instance-123', instanceData: { title: 'Updated' } }
        )
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe('Failed to update instance')
    })
  })

  describe('deleteInstance async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = inventoryReducer(
        initialState,
        deleteInstance.pending('requestId', 'instance-123')
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should remove instance from instances array when fulfilled', () => {
      const existingInstances: Instance[] = [
        {
          id: 'instance-1',
          title: 'Book 1',
          instance_type_id: 'type-1'
        },
        {
          id: 'instance-2',
          title: 'Book 2',
          instance_type_id: 'type-1'
        },
        {
          id: 'instance-3',
          title: 'Book 3',
          instance_type_id: 'type-1'
        }
      ]

      const stateWithInstances: InventoryState = {
        ...initialState,
        instances: existingInstances,
        loading: true
      }

      const nextState = inventoryReducer(
        stateWithInstances,
        deleteInstance.fulfilled('instance-2', 'requestId', 'instance-2')
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.instances).toHaveLength(2)
      expect(nextState.instances.find(inst => inst.id === 'instance-2')).toBeUndefined()
      expect(nextState.instances[0]).toEqual(existingInstances[0])
      expect(nextState.instances[1]).toEqual(existingInstances[2])
      expect(nextState.error).toBeNull()
    })

    it('should clear selectedInstance if it matches the deleted instance', () => {
      const selectedInstance: Instance = {
        id: 'instance-2',
        title: 'Book 2',
        instance_type_id: 'type-1'
      }

      const stateWithSelected: InventoryState = {
        ...initialState,
        instances: [selectedInstance],
        selectedInstance: selectedInstance,
        loading: true
      }

      const nextState = inventoryReducer(
        stateWithSelected,
        deleteInstance.fulfilled('instance-2', 'requestId', 'instance-2')
      )

      expect(nextState.selectedInstance).toBeNull()
      expect(nextState.instances).toHaveLength(0)
    })

    it('should not clear selectedInstance if it does not match the deleted instance', () => {
      const selectedInstance: Instance = {
        id: 'instance-1',
        title: 'Book 1',
        instance_type_id: 'type-1'
      }

      const instanceToDelete: Instance = {
        id: 'instance-2',
        title: 'Book 2',
        instance_type_id: 'type-1'
      }

      const stateWithSelected: InventoryState = {
        ...initialState,
        instances: [selectedInstance, instanceToDelete],
        selectedInstance: selectedInstance,
        loading: true
      }

      const nextState = inventoryReducer(
        stateWithSelected,
        deleteInstance.fulfilled('instance-2', 'requestId', 'instance-2')
      )

      expect(nextState.selectedInstance).toEqual(selectedInstance)
      expect(nextState.instances).toHaveLength(1)
      expect(nextState.instances[0]).toEqual(selectedInstance)
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to delete instance'

      const nextState = inventoryReducer(
        { ...initialState, loading: true },
        deleteInstance.rejected(new Error(errorMessage), 'requestId', 'instance-123')
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })

    it('should use default error message when no error message provided', () => {
      const error = new Error()
      error.message = ''

      const nextState = inventoryReducer(
        { ...initialState, loading: true },
        deleteInstance.rejected(error, 'requestId', 'instance-123')
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe('Failed to delete instance')
    })
  })

  describe('initial state', () => {
    it('should return the initial state when no action is provided', () => {
      const state = inventoryReducer(undefined, { type: 'unknown' })

      expect(state).toEqual(initialState)
    })

    it('should have correct default filter values', () => {
      const state = inventoryReducer(undefined, { type: 'unknown' })

      expect(state.filters.page).toBe(1)
      expect(state.filters.page_size).toBe(20)
      expect(state.filters.q).toBeUndefined()
    })

    it('should initialize with empty instances array', () => {
      const state = inventoryReducer(undefined, { type: 'unknown' })

      expect(state.instances).toEqual([])
      expect(state.selectedInstance).toBeNull()
    })

    it('should initialize with no loading or error state', () => {
      const state = inventoryReducer(undefined, { type: 'unknown' })

      expect(state.loading).toBe(false)
      expect(state.error).toBeNull()
      expect(state.meta).toBeNull()
    })
  })

  describe('complex state transitions', () => {
    it('should handle multiple filter updates correctly', () => {
      let state = inventoryReducer(initialState, setFilters({ q: 'python' }))
      expect(state.filters.q).toBe('python')

      state = inventoryReducer(state, setFilters({ page: 3 }))
      expect(state.filters.page).toBe(3)
      expect(state.filters.q).toBeUndefined()

      state = inventoryReducer(state, setFilters({ page: 3, page_size: 50, q: 'python' }))
      expect(state.filters.q).toBe('python')
      expect(state.filters.page).toBe(3)
      expect(state.filters.page_size).toBe(50)
    })

    it('should clear error after setting it', () => {
      const stateWithError = inventoryReducer(
        initialState,
        fetchInstances.rejected(new Error('Network error'), 'requestId', {})
      )

      expect(stateWithError.error).toBe('Network error')

      const clearedState = inventoryReducer(stateWithError, clearError())

      expect(clearedState.error).toBeNull()
    })

    it('should maintain other state when updating selectedInstance', () => {
      const stateWithData: InventoryState = {
        ...initialState,
        instances: [
          {
            id: 'instance-1',
            title: 'Book 1',
            instance_type_id: 'type-1'
          }
        ],
        meta: {
          page: 1,
          page_size: 20,
          total_items: 1,
          total_pages: 1
        }
      }

      const mockInstance: Instance = {
        id: 'instance-2',
        title: 'Book 2',
        instance_type_id: 'type-1'
      }

      const nextState = inventoryReducer(stateWithData, setSelectedInstance(mockInstance))

      expect(nextState.instances).toEqual(stateWithData.instances)
      expect(nextState.meta).toEqual(stateWithData.meta)
      expect(nextState.selectedInstance).toEqual(mockInstance)
    })

    it('should handle sequential async operations', () => {
      let state = inventoryReducer(initialState, fetchInstances.pending('req1', {}))
      expect(state.loading).toBe(true)

      state = inventoryReducer(
        state,
        fetchInstances.fulfilled({ data: [], meta: { page: 1, page_size: 20, total_items: 0, total_pages: 0 } }, 'req1', {})
      )
      expect(state.loading).toBe(false)
      expect(state.instances).toEqual([])

      state = inventoryReducer(state, fetchInstanceById.pending('req2', 'instance-1'))
      expect(state.loading).toBe(true)

      const mockInstance: Instance = {
        id: 'instance-1',
        title: 'Fetched Book',
        instance_type_id: 'type-1'
      }

      state = inventoryReducer(state, fetchInstanceById.fulfilled(mockInstance, 'req2', 'instance-1'))
      expect(state.loading).toBe(false)
      expect(state.selectedInstance).toEqual(mockInstance)
    })

    it('should preserve instances when fetching by ID', () => {
      const existingInstances: Instance[] = [
        {
          id: 'instance-1',
          title: 'Book 1',
          instance_type_id: 'type-1'
        }
      ]

      const stateWithInstances: InventoryState = {
        ...initialState,
        instances: existingInstances
      }

      const mockInstance: Instance = {
        id: 'instance-2',
        title: 'Book 2',
        instance_type_id: 'type-1'
      }

      const nextState = inventoryReducer(
        stateWithInstances,
        fetchInstanceById.fulfilled(mockInstance, 'requestId', 'instance-2')
      )

      expect(nextState.instances).toEqual(existingInstances)
      expect(nextState.selectedInstance).toEqual(mockInstance)
    })
  })
})
