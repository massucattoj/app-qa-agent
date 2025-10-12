import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useAuthStore } from './auth-store'

// Mock fetch
global.fetch = vi.fn()

describe('Auth Store', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Reset store state
    useAuthStore.setState({ user: null, token: null, isLoading: false })
  })

  it('should login successfully', async () => {
    const mockResponse = {
      user: { id: '1', name: 'Test', email: 'test@test.com' },
      token: 'fake-token'
    }
    
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse)
    } as Response)

    await useAuthStore.getState().login('test@test.com', 'password')
    
    expect(useAuthStore.getState().user).toEqual(mockResponse.user)
    expect(useAuthStore.getState().token).toBe(mockResponse.token)
  })

  it('should logout and clear state', () => {
    useAuthStore.setState({ 
      user: { id: '1', name: 'Test', email: 'test@test.com' }, 
      token: 'fake-token' 
    })
    
    useAuthStore.getState().logout()
    
    expect(useAuthStore.getState().user).toBeNull()
    expect(useAuthStore.getState().token).toBeNull()
  })
})