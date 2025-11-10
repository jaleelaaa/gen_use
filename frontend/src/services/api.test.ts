import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import axios from 'axios'
import api from './api'

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: vi.fn((key: string) => store[key] || null),
    setItem: vi.fn((key: string, value: string) => { store[key] = value }),
    removeItem: vi.fn((key: string) => { delete store[key] }),
    clear: vi.fn(() => { store = {} }),
  }
})()

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
})

// Mock window.location
delete (window as any).location
window.location = { href: '' } as any

describe('API Service', () => {
  beforeEach(() => {
    localStorageMock.clear()
    vi.clearAllMocks()
    window.location.href = ''
  })

  describe('Configuration', () => {
    it('should create axios instance with correct base URL', () => {
      expect(api.defaults.baseURL).toBeDefined()
      // Should use environment variable or default
      expect(api.defaults.baseURL).toMatch(/api\/v1$/)
    })

    it('should set Content-Type header to application/json', () => {
      expect(api.defaults.headers['Content-Type']).toBe('application/json')
    })
  })

  describe('Request Interceptor', () => {
    it('should add Authorization header when token exists', async () => {
      const token = 'test-token-123'
      localStorageMock.setItem('token', token)
      localStorageMock.getItem.mockReturnValue(token)

      // Create a mock adapter to intercept the request
      const mockAdapter = vi.fn((config) => {
        expect(config.headers.Authorization).toBe(`Bearer ${token}`)
        return Promise.resolve({ data: {}, status: 200, statusText: 'OK', headers: {}, config })
      })

      api.defaults.adapter = mockAdapter as any

      try {
        await api.get('/test')
      } catch (e) {
        // Ignore errors, we're just testing the interceptor
      }

      expect(mockAdapter).toHaveBeenCalled()
      expect(localStorageMock.getItem).toHaveBeenCalledWith('token')
    })

    it('should not add Authorization header when token does not exist', async () => {
      localStorageMock.getItem.mockReturnValue(null)

      const mockAdapter = vi.fn((config) => {
        expect(config.headers.Authorization).toBeUndefined()
        return Promise.resolve({ data: {}, status: 200, statusText: 'OK', headers: {}, config })
      })

      api.defaults.adapter = mockAdapter as any

      try {
        await api.get('/test')
      } catch (e) {
        // Ignore errors
      }

      expect(localStorageMock.getItem).toHaveBeenCalledWith('token')
    })

    it('should handle request interceptor errors', async () => {
      const error = new Error('Request error')

      const mockAdapter = vi.fn(() => Promise.reject(error))
      api.defaults.adapter = mockAdapter as any

      await expect(api.get('/test')).rejects.toThrow('Request error')
    })
  })

  describe('Response Interceptor', () => {
    it('should pass through successful responses', async () => {
      const mockData = { id: 1, name: 'Test' }
      const mockAdapter = vi.fn(() =>
        Promise.resolve({
          data: mockData,
          status: 200,
          statusText: 'OK',
          headers: {},
          config: {} as any,
        })
      )

      api.defaults.adapter = mockAdapter as any

      const response = await api.get('/test')

      expect(response.data).toEqual(mockData)
      expect(response.status).toBe(200)
    })

    it('should handle 401 unauthorized by clearing tokens', async () => {
      localStorageMock.setItem('token', 'test-token')
      localStorageMock.setItem('refreshToken', 'refresh-token')

      const mockAdapter = vi.fn(() =>
        Promise.reject({
          response: {
            status: 401,
            data: { message: 'Unauthorized' },
          },
        })
      )

      api.defaults.adapter = mockAdapter as any

      try {
        await api.get('/test')
      } catch (error: any) {
        expect(error.response.status).toBe(401)
      }

      // Check tokens were cleared
      expect(localStorageMock.removeItem).toHaveBeenCalledWith('token')
      expect(localStorageMock.removeItem).toHaveBeenCalledWith('refreshToken')

      // Check redirect to login
      expect(window.location.href).toBe('/login')
    })

    it('should handle 401 without tokens in storage', async () => {
      // No tokens set
      localStorageMock.getItem.mockReturnValue(null)

      const mockAdapter = vi.fn(() =>
        Promise.reject({
          response: {
            status: 401,
            data: { message: 'Unauthorized' },
          },
        })
      )

      api.defaults.adapter = mockAdapter as any

      try {
        await api.get('/test')
      } catch (error: any) {
        expect(error.response.status).toBe(401)
      }

      expect(window.location.href).toBe('/login')
    })

    it('should not handle non-401 errors specially', async () => {
      const mockAdapter = vi.fn(() =>
        Promise.reject({
          response: {
            status: 404,
            data: { message: 'Not found' },
          },
        })
      )

      api.defaults.adapter = mockAdapter as any

      try {
        await api.get('/test')
        expect.fail('Should have thrown error')
      } catch (error: any) {
        expect(error.response.status).toBe(404)
        expect(error.response.data.message).toBe('Not found')
      }

      // Should not clear tokens or redirect for non-401 errors
      expect(localStorageMock.removeItem).not.toHaveBeenCalled()
      expect(window.location.href).toBe('')
    })

    it('should handle 500 server errors', async () => {
      const mockAdapter = vi.fn(() =>
        Promise.reject({
          response: {
            status: 500,
            data: { message: 'Internal server error' },
          },
        })
      )

      api.defaults.adapter = mockAdapter as any

      try {
        await api.get('/test')
        expect.fail('Should have thrown error')
      } catch (error: any) {
        expect(error.response.status).toBe(500)
      }

      expect(window.location.href).toBe('')
    })

    it('should handle network errors without response', async () => {
      const mockAdapter = vi.fn(() =>
        Promise.reject(new Error('Network Error'))
      )

      api.defaults.adapter = mockAdapter as any

      try {
        await api.get('/test')
        expect.fail('Should have thrown error')
      } catch (error: any) {
        expect(error.message).toBe('Network Error')
      }

      // Should not redirect on network errors
      expect(window.location.href).toBe('')
    })

    it('should handle 403 forbidden errors', async () => {
      const mockAdapter = vi.fn(() =>
        Promise.reject({
          response: {
            status: 403,
            data: { message: 'Forbidden' },
          },
        })
      )

      api.defaults.adapter = mockAdapter as any

      try {
        await api.get('/test')
        expect.fail('Should have thrown error')
      } catch (error: any) {
        expect(error.response.status).toBe(403)
      }

      // Should not clear tokens for 403
      expect(localStorageMock.removeItem).not.toHaveBeenCalled()
      expect(window.location.href).toBe('')
    })
  })

  describe('HTTP Methods', () => {
    it('should support GET requests', async () => {
      const mockData = { result: 'success' }
      const mockAdapter = vi.fn(() =>
        Promise.resolve({
          data: mockData,
          status: 200,
          statusText: 'OK',
          headers: {},
          config: {} as any,
        })
      )

      api.defaults.adapter = mockAdapter as any
      const response = await api.get('/test')

      expect(response.data).toEqual(mockData)
    })

    it('should support POST requests', async () => {
      const postData = { name: 'Test' }
      const mockData = { id: 1, ...postData }

      const mockAdapter = vi.fn((config) => {
        expect(config.data).toBe(JSON.stringify(postData))
        return Promise.resolve({
          data: mockData,
          status: 201,
          statusText: 'Created',
          headers: {},
          config: {} as any,
        })
      })

      api.defaults.adapter = mockAdapter as any
      const response = await api.post('/test', postData)

      expect(response.data).toEqual(mockData)
      expect(response.status).toBe(201)
    })

    it('should support PUT requests', async () => {
      const putData = { id: 1, name: 'Updated' }
      const mockAdapter = vi.fn(() =>
        Promise.resolve({
          data: putData,
          status: 200,
          statusText: 'OK',
          headers: {},
          config: {} as any,
        })
      )

      api.defaults.adapter = mockAdapter as any
      const response = await api.put('/test/1', putData)

      expect(response.data).toEqual(putData)
    })

    it('should support DELETE requests', async () => {
      const mockAdapter = vi.fn(() =>
        Promise.resolve({
          data: { message: 'Deleted' },
          status: 204,
          statusText: 'No Content',
          headers: {},
          config: {} as any,
        })
      )

      api.defaults.adapter = mockAdapter as any
      const response = await api.delete('/test/1')

      expect(response.status).toBe(204)
    })
  })

  describe('Edge Cases', () => {
    it('should handle empty response data', async () => {
      const mockAdapter = vi.fn(() =>
        Promise.resolve({
          data: null,
          status: 204,
          statusText: 'No Content',
          headers: {},
          config: {} as any,
        })
      )

      api.defaults.adapter = mockAdapter as any
      const response = await api.get('/test')

      expect(response.data).toBeNull()
    })

    it('should handle malformed error responses', async () => {
      const mockAdapter = vi.fn(() =>
        Promise.reject({
          response: {
            status: 400,
            // No data field
          },
        })
      )

      api.defaults.adapter = mockAdapter as any

      try {
        await api.get('/test')
        expect.fail('Should have thrown error')
      } catch (error: any) {
        expect(error.response.status).toBe(400)
      }
    })

    it('should handle concurrent requests with token', async () => {
      const token = 'test-token'
      localStorageMock.setItem('token', token)
      localStorageMock.getItem.mockReturnValue(token)

      const mockAdapter = vi.fn(() =>
        Promise.resolve({
          data: { success: true },
          status: 200,
          statusText: 'OK',
          headers: {},
          config: {} as any,
        })
      )

      api.defaults.adapter = mockAdapter as any

      // Make multiple concurrent requests
      const requests = [
        api.get('/test1'),
        api.get('/test2'),
        api.get('/test3'),
      ]

      const responses = await Promise.all(requests)

      expect(responses).toHaveLength(3)
      expect(mockAdapter).toHaveBeenCalledTimes(3)
    })
  })
})
