/**
 * Dashboard Component Tests
 * Tests real-time statistics, auto-refresh, and quick actions
 */

import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'

// Mock all dependencies BEFORE any imports
vi.mock('../store/hooks')
vi.mock('../contexts/LanguageContext')

vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => {
      const { initial, animate, transition, variants, whileHover, whileTap, ...rest } = props
      return <div {...rest}>{children}</div>
    },
    p: ({ children, ...props }: any) => {
      const { initial, animate, transition, variants, whileHover, whileTap, style, ...rest } = props
      return <p {...rest} style={style}>{children}</p>
    }
  }
}))

vi.mock('lucide-react', () => ({
  BookOpen: ({ className }: any) => <svg data-testid="icon-book-open" className={className} />,
  Users: ({ className }: any) => <svg data-testid="icon-users" className={className} />,
  RefreshCw: ({ className }: any) => <svg data-testid="icon-refresh" className={className} />,
  AlertCircle: ({ className }: any) => <svg data-testid="icon-alert" className={className} />,
  TrendingUp: ({ className }: any) => <svg data-testid="icon-trending" className={className} />,
  Clock: ({ className }: any) => <svg data-testid="icon-clock" className={className} />,
  ArrowRight: ({ className }: any) => <svg data-testid="icon-arrow" className={className} />,
  CheckCircle2: ({ className }: any) => <svg data-testid="icon-check" className={className} />,
  Database: ({ className }: any) => <svg data-testid="icon-database" className={className} />,
  Zap: ({ className }: any) => <svg data-testid="icon-zap" className={className} />,
  BookMarked: ({ className }: any) => <svg data-testid="icon-bookmarked" className={className} />,
  UserPlus: ({ className }: any) => <svg data-testid="icon-userplus" className={className} />,
  Repeat: ({ className }: any) => <svg data-testid="icon-repeat" className={className} />
}))

vi.mock('@/components/ui/card', () => ({
  Card: ({ children, className }: any) => <div data-testid="card" className={className}>{children}</div>,
  CardContent: ({ children, className }: any) => <div data-testid="card-content" className={className}>{children}</div>,
  CardHeader: ({ children, className }: any) => <div data-testid="card-header" className={className}>{children}</div>,
  CardTitle: ({ children, className }: any) => <div data-testid="card-title" className={className}>{children}</div>,
  CardDescription: ({ children, className }: any) => <div data-testid="card-description" className={className}>{children}</div>
}))

vi.mock('@/components/ui/button', () => ({
  Button: ({ children, onClick, disabled, asChild, variant, className, ...props }: any) => {
    if (asChild && children) {
      return children
    }
    return (
      <button onClick={onClick} disabled={disabled} className={className} {...props}>
        {children}
      </button>
    )
  }
}))

vi.mock('@/components/ui/badge', () => ({
  Badge: ({ children, className, variant }: any) => <span data-testid="badge" className={className}>{children}</span>
}))

vi.mock('@/components/ui/separator', () => ({
  Separator: ({ className }: any) => <hr data-testid="separator" className={className} />
}))

// Import modules after declaring mocks
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { useLanguage } from '../contexts/LanguageContext'
import * as dashboardSlice from '../store/slices/dashboardSlice'
import Dashboard from './Dashboard'

// Set up mock implementations
vi.mocked(useAppDispatch).mockReturnValue(vi.fn())
vi.mocked(useAppSelector).mockReturnValue({
  stats: { totalItems: 0, activeLoans: 0, totalUsers: 0, overdueItems: 0 },
  recentLoans: [],
  loading: false,
  error: null
})
vi.mocked(useLanguage).mockReturnValue({
  language: 'en',
  setLanguage: vi.fn(),
  t: (key: string) => key,
  isRTL: false
})

describe('Dashboard Component', () => {
  let mockDispatch: ReturnType<typeof vi.fn>
  let mockT: ReturnType<typeof vi.fn>
  let mockUseAppSelector: ReturnType<typeof vi.fn>

  const defaultState = {
    stats: {
      totalItems: 1250,
      activeLoans: 325,
      totalUsers: 450,
      overdueItems: 15
    },
    recentLoans: [
      {
        id: 'loan-1',
        item_title: 'The Great Gatsby',
        user_name: 'John Doe',
        user_barcode: '12345',
        due_date: '2025-12-01T00:00:00Z',
        status: 'open' as const
      },
      {
        id: 'loan-2',
        item_title: 'To Kill a Mockingbird',
        user_name: 'Jane Smith',
        user_barcode: '67890',
        due_date: '2025-12-05T00:00:00Z',
        status: 'open' as const
      }
    ],
    loading: false,
    error: null
  }

  beforeEach(() => {
    vi.clearAllMocks()
    vi.clearAllTimers()
    vi.useFakeTimers()

    mockDispatch = vi.fn()
    mockT = vi.fn((key: string) => {
      const translations: Record<string, string> = {
        'dashboard.title': 'Dashboard',
        'dashboard.subtitle': 'Library management system overview',
        'dashboard.refresh': 'Refresh',
        'dashboard.error': 'Error loading dashboard data',
        'stats.totalItems': 'Total Items',
        'stats.totalItems.desc': 'In catalog',
        'stats.activeLoans': 'Active Loans',
        'stats.activeLoans.desc': 'Currently checked out',
        'stats.totalUsers': 'Total Users',
        'stats.totalUsers.desc': 'Registered users',
        'stats.overdueItems': 'Overdue Items',
        'stats.overdueItems.desc': 'Require attention',
        'quickActions.checkout': 'Quick Check-Out',
        'quickActions.checkout.desc': 'Process a new loan transaction',
        'quickActions.addItem': 'Add New Item',
        'quickActions.addItem.desc': 'Create a new catalog record',
        'quickActions.manageUsers': 'Manage Users',
        'quickActions.manageUsers.desc': 'Add or update patron accounts',
        'quickActions.goTo': 'Go to',
        'activity.recentLoans': 'Recent Loans',
        'activity.noLoans': 'No recent loans',
        'activity.active': 'Active',
        'activity.user': 'User',
        'activity.due': 'Due',
        'system.status': 'System Status',
        'system.apiStatus': 'API Service',
        'system.apiStatus.desc': 'Operational',
        'system.database': 'Database',
        'system.database.desc': 'Connected',
        'system.cache': 'Cache',
        'system.cache.desc': 'Active',
        'system.overdue': 'Overdue Alert',
        'system.overdue.desc': 'items need attention',
        'common.loading': 'Loading...',
        'circulation.recent.unknownItem': 'Unknown'
      }
      return translations[key] || key
    })

    mockUseAppSelector = vi.fn()

    vi.mocked(useAppDispatch).mockReturnValue(mockDispatch)
    vi.mocked(useLanguage).mockReturnValue({
      language: 'en',
      setLanguage: vi.fn(),
      t: mockT,
      isRTL: false
    })
    vi.mocked(useAppSelector).mockImplementation(mockUseAppSelector)
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  describe('Component Rendering', () => {
    it('should render dashboard header with title and subtitle', () => {
      mockUseAppSelector.mockReturnValue(defaultState)

      render(<Dashboard />)

      expect(screen.getByText('Dashboard')).toBeInTheDocument()
      expect(screen.getByText('Library management system overview')).toBeInTheDocument()
    })

    it('should render refresh button', () => {
      mockUseAppSelector.mockReturnValue(defaultState)

      render(<Dashboard />)

      const refreshButton = screen.getByRole('button', { name: /refresh/i })
      expect(refreshButton).toBeInTheDocument()
      expect(refreshButton).not.toBeDisabled()
    })

    it('should render all four statistics cards', () => {
      mockUseAppSelector.mockReturnValue(defaultState)

      render(<Dashboard />)

      expect(screen.getByText('Total Items')).toBeInTheDocument()
      expect(screen.getByText('1,250')).toBeInTheDocument()

      expect(screen.getByText('Active Loans')).toBeInTheDocument()
      expect(screen.getByText('325')).toBeInTheDocument()

      expect(screen.getByText('Total Users')).toBeInTheDocument()
      expect(screen.getByText('450')).toBeInTheDocument()

      expect(screen.getByText('Overdue Items')).toBeInTheDocument()
      expect(screen.getByText('15')).toBeInTheDocument()
    })

    it('should render statistics descriptions', () => {
      mockUseAppSelector.mockReturnValue(defaultState)

      render(<Dashboard />)

      expect(screen.getByText('In catalog')).toBeInTheDocument()
      expect(screen.getByText('Currently checked out')).toBeInTheDocument()
      expect(screen.getByText('Registered users')).toBeInTheDocument()
      expect(screen.getByText('Require attention')).toBeInTheDocument()
    })

    it('should render quick actions section', () => {
      mockUseAppSelector.mockReturnValue(defaultState)

      render(<Dashboard />)

      expect(screen.getByText('Quick Check-Out')).toBeInTheDocument()
      expect(screen.getByText('Process a new loan transaction')).toBeInTheDocument()

      expect(screen.getByText('Add New Item')).toBeInTheDocument()
      expect(screen.getByText('Create a new catalog record')).toBeInTheDocument()

      expect(screen.getByText('Manage Users')).toBeInTheDocument()
      expect(screen.getByText('Add or update patron accounts')).toBeInTheDocument()
    })

    it('should render recent loans section', () => {
      mockUseAppSelector.mockReturnValue(defaultState)

      render(<Dashboard />)

      expect(screen.getByText('Recent Loans')).toBeInTheDocument()
      expect(screen.getByText('The Great Gatsby')).toBeInTheDocument()
      expect(screen.getByText('To Kill a Mockingbird')).toBeInTheDocument()
    })

    it('should render system status section', () => {
      mockUseAppSelector.mockReturnValue(defaultState)

      render(<Dashboard />)

      expect(screen.getByText('System Status')).toBeInTheDocument()
      expect(screen.getByText('API Service')).toBeInTheDocument()
      expect(screen.getByText('Database')).toBeInTheDocument()
      expect(screen.getByText('Cache')).toBeInTheDocument()
    })
  })

  describe('Data Fetching', () => {
    it('should dispatch fetchDashboardStats on mount', () => {
      mockUseAppSelector.mockReturnValue(defaultState)

      render(<Dashboard />)

      // Should be called twice on mount (stats and loans)
      expect(mockDispatch).toHaveBeenCalled()
      expect(mockDispatch.mock.calls.length).toBeGreaterThanOrEqual(2)
    })

    it('should dispatch fetchRecentLoans on mount', () => {
      mockUseAppSelector.mockReturnValue(defaultState)

      render(<Dashboard />)

      // Should be called twice on mount (stats and loans)
      expect(mockDispatch).toHaveBeenCalled()
      expect(mockDispatch.mock.calls.length).toBeGreaterThanOrEqual(2)
    })

    it('should set up auto-refresh interval', () => {
      mockUseAppSelector.mockReturnValue(defaultState)

      render(<Dashboard />)

      // Initial calls on mount
      expect(mockDispatch).toHaveBeenCalledTimes(2)

      // Advance timer by 30 seconds
      vi.advanceTimersByTime(30000)

      // Should have called dispatch again (2 more times)
      expect(mockDispatch).toHaveBeenCalledTimes(4)

      // Advance another 30 seconds
      vi.advanceTimersByTime(30000)

      // Should have called dispatch again (2 more times)
      expect(mockDispatch).toHaveBeenCalledTimes(6)
    })

    it('should clean up interval on unmount', () => {
      mockUseAppSelector.mockReturnValue(defaultState)

      const { unmount } = render(<Dashboard />)

      // Initial calls
      expect(mockDispatch).toHaveBeenCalledTimes(2)

      unmount()

      // Advance timer
      vi.advanceTimersByTime(30000)

      // Should not have called dispatch again
      expect(mockDispatch).toHaveBeenCalledTimes(2)
    })
  })

  describe('User Interactions', () => {
    it('should refresh data when refresh button is clicked', async () => {
      // Use real timers for this test to avoid timeout issues with userEvent
      vi.useRealTimers()

      mockUseAppSelector.mockReturnValue(defaultState)
      const user = userEvent.setup()

      render(<Dashboard />)

      // Clear initial calls
      mockDispatch.mockClear()

      const refreshButton = screen.getByRole('button', { name: /refresh/i })
      await user.click(refreshButton)

      // Should dispatch both actions
      expect(mockDispatch).toHaveBeenCalled()
      expect(mockDispatch.mock.calls.length).toBeGreaterThanOrEqual(2)

      // Restore fake timers
      vi.useFakeTimers()
    })

    it('should disable refresh button when loading', () => {
      mockUseAppSelector.mockReturnValue({
        ...defaultState,
        loading: true
      })

      render(<Dashboard />)

      const refreshButton = screen.getByRole('button', { name: /refresh/i })
      expect(refreshButton).toBeDisabled()
    })
  })

  describe('Loading States', () => {
    it('should show loading animation in stats when loading', () => {
      mockUseAppSelector.mockReturnValue({
        ...defaultState,
        loading: true
      })

      render(<Dashboard />)

      const loadingElements = screen.getAllByText('...')
      expect(loadingElements.length).toBeGreaterThan(0)
    })

    it('should show loading message in recent loans when loading and no loans', () => {
      mockUseAppSelector.mockReturnValue({
        ...defaultState,
        recentLoans: [],
        loading: true
      })

      render(<Dashboard />)

      expect(screen.getByText('Loading...')).toBeInTheDocument()
    })

    it('should show empty state when no recent loans', () => {
      mockUseAppSelector.mockReturnValue({
        ...defaultState,
        recentLoans: [],
        loading: false
      })

      render(<Dashboard />)

      expect(screen.getByText('No recent loans')).toBeInTheDocument()
    })
  })

  describe('Error Handling', () => {
    it('should display error message when error exists', () => {
      mockUseAppSelector.mockReturnValue({
        ...defaultState,
        error: 'Failed to fetch dashboard data'
      })

      render(<Dashboard />)

      expect(screen.getByText('Error loading dashboard data')).toBeInTheDocument()
      expect(screen.getByText('Failed to fetch dashboard data')).toBeInTheDocument()
    })

    it('should not display error message when error is null', () => {
      mockUseAppSelector.mockReturnValue(defaultState)

      render(<Dashboard />)

      expect(screen.queryByText('Error loading dashboard data')).not.toBeInTheDocument()
    })
  })

  describe('Recent Loans Display', () => {
    it('should display loan details correctly', () => {
      mockUseAppSelector.mockReturnValue(defaultState)

      render(<Dashboard />)

      expect(screen.getByText('The Great Gatsby')).toBeInTheDocument()
      expect(screen.getByText(/John Doe/)).toBeInTheDocument()

      expect(screen.getByText('To Kill a Mockingbird')).toBeInTheDocument()
      expect(screen.getByText(/Jane Smith/)).toBeInTheDocument()

      // Check that dates are displayed (there will be multiple with "2025")
      const dateElements = screen.getAllByText(/2025/)
      expect(dateElements.length).toBeGreaterThan(0)
    })

    it('should display active badge for loans', () => {
      mockUseAppSelector.mockReturnValue(defaultState)

      render(<Dashboard />)

      const badges = screen.getAllByText('Active')
      expect(badges.length).toBeGreaterThanOrEqual(2)
    })

    it('should handle loans with missing item_title', () => {
      mockUseAppSelector.mockReturnValue({
        ...defaultState,
        recentLoans: [
          {
            id: 'loan-3',
            user_name: 'Test User',
            due_date: '2025-12-01T00:00:00Z',
            status: 'open' as const
          }
        ]
      })

      render(<Dashboard />)

      expect(screen.getByText('Unknown')).toBeInTheDocument()
    })

    it('should handle loans with missing user_name', () => {
      mockUseAppSelector.mockReturnValue({
        ...defaultState,
        recentLoans: [
          {
            id: 'loan-3',
            item_title: 'Test Book',
            user_barcode: '99999',
            due_date: '2025-12-01T00:00:00Z',
            status: 'open' as const
          }
        ]
      })

      render(<Dashboard />)

      expect(screen.getByText(/99999/)).toBeInTheDocument()
    })

    it('should handle loans with missing due_date', () => {
      mockUseAppSelector.mockReturnValue({
        ...defaultState,
        recentLoans: [
          {
            id: 'loan-3',
            item_title: 'Test Book',
            user_name: 'Test User',
            status: 'open' as const
          }
        ]
      })

      render(<Dashboard />)

      expect(screen.getByText(/N\/A/)).toBeInTheDocument()
    })
  })

  describe('Conditional Rendering', () => {
    it('should show overdue alert when overdueItems > 0', () => {
      mockUseAppSelector.mockReturnValue({
        ...defaultState,
        stats: {
          ...defaultState.stats,
          overdueItems: 5
        }
      })

      render(<Dashboard />)

      expect(screen.getByText('Overdue Alert')).toBeInTheDocument()
      expect(screen.getByText(/5.*items need attention/)).toBeInTheDocument()
    })

    it('should not show overdue alert when overdueItems is 0', () => {
      mockUseAppSelector.mockReturnValue({
        ...defaultState,
        stats: {
          ...defaultState.stats,
          overdueItems: 0
        }
      })

      render(<Dashboard />)

      expect(screen.queryByText('Overdue Alert')).not.toBeInTheDocument()
    })
  })

  describe('Quick Actions Links', () => {
    it('should have correct href for circulation link', () => {
      mockUseAppSelector.mockReturnValue(defaultState)

      render(<Dashboard />)

      const circulationLinks = screen.getAllByRole('link')
      const circulationLink = circulationLinks.find(link =>
        link.getAttribute('href') === '/circulation'
      )
      expect(circulationLink).toBeInTheDocument()
    })

    it('should have correct href for inventory link', () => {
      mockUseAppSelector.mockReturnValue(defaultState)

      render(<Dashboard />)

      const inventoryLinks = screen.getAllByRole('link')
      const inventoryLink = inventoryLinks.find(link =>
        link.getAttribute('href') === '/inventory'
      )
      expect(inventoryLink).toBeInTheDocument()
    })

    it('should have correct href for users link', () => {
      mockUseAppSelector.mockReturnValue(defaultState)

      render(<Dashboard />)

      const usersLinks = screen.getAllByRole('link')
      const usersLink = usersLinks.find(link =>
        link.getAttribute('href') === '/users'
      )
      expect(usersLink).toBeInTheDocument()
    })
  })

  describe('Number Formatting', () => {
    it('should format large numbers with commas', () => {
      mockUseAppSelector.mockReturnValue({
        ...defaultState,
        stats: {
          totalItems: 12500,
          activeLoans: 3250,
          totalUsers: 4500,
          overdueItems: 150
        }
      })

      render(<Dashboard />)

      expect(screen.getByText('12,500')).toBeInTheDocument()
      expect(screen.getByText('3,250')).toBeInTheDocument()
      expect(screen.getByText('4,500')).toBeInTheDocument()
      expect(screen.getByText('150')).toBeInTheDocument()
    })

    it('should handle zero values', () => {
      mockUseAppSelector.mockReturnValue({
        ...defaultState,
        stats: {
          totalItems: 0,
          activeLoans: 0,
          totalUsers: 0,
          overdueItems: 0
        }
      })

      render(<Dashboard />)

      const zeroValues = screen.getAllByText('0')
      expect(zeroValues.length).toBeGreaterThan(0)
    })
  })
})
