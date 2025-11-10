/**
 * Courses Redux Slice Tests
 * Tests course management and reserves
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'
import coursesReducer, {
  setSelectedCourse,
  setFilters,
  clearError,
  clearReserves,
  fetchCourses,
  fetchCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  fetchCourseReserves,
  createCourseReserve,
  deleteCourseReserve
} from './coursesSlice'
import type { CoursesState } from './coursesSlice'
import type { Course, Reserve, PaginationMeta } from '../../types/course'
import api from '../../services/api'

// Mock the api module
vi.mock('../../services/api', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn()
  }
}))

describe('coursesSlice', () => {
  let initialState: CoursesState

  beforeEach(() => {
    vi.clearAllMocks()

    initialState = {
      courses: [],
      selectedCourse: null,
      reserves: [],
      loading: false,
      error: null,
      meta: null,
      filters: {
        page: 1,
        page_size: 20,
        search: undefined,
        is_active: undefined,
        term: undefined
      }
    }
  })

  describe('reducers', () => {
    describe('setSelectedCourse', () => {
      it('should set selected course when course provided', () => {
        const mockCourse: Course = {
          id: 'course-123',
          name: 'Advanced Mathematics',
          code: 'MATH-501',
          department_id: 'dept-1',
          term: 'Fall 2025',
          start_date: '2025-09-01',
          end_date: '2025-12-15',
          instructor_id: 'instructor-1',
          is_active: true,
          description: 'Advanced course in mathematics',
          tenant_id: 'tenant-1',
          created_date: '2025-01-01T00:00:00Z',
          updated_date: '2025-01-01T00:00:00Z'
        }

        const nextState = coursesReducer(initialState, setSelectedCourse(mockCourse))

        expect(nextState.selectedCourse).toEqual(mockCourse)
      })

      it('should clear selected course when null provided', () => {
        const stateWithCourse: CoursesState = {
          ...initialState,
          selectedCourse: {
            id: 'course-123',
            name: 'Advanced Mathematics',
            code: 'MATH-501',
            is_active: true,
            tenant_id: 'tenant-1',
            created_date: '2025-01-01T00:00:00Z'
          }
        }

        const nextState = coursesReducer(stateWithCourse, setSelectedCourse(null))

        expect(nextState.selectedCourse).toBeNull()
      })
    })

    describe('setFilters', () => {
      it('should update filters with new values', () => {
        const newFilters = {
          page: 2,
          page_size: 10,
          search: 'mathematics',
          is_active: true,
          term: 'Fall 2025'
        }

        const nextState = coursesReducer(initialState, setFilters(newFilters))

        expect(nextState.filters).toEqual(newFilters)
      })

      it('should completely replace existing filters', () => {
        const stateWithFilters: CoursesState = {
          ...initialState,
          filters: {
            page: 1,
            page_size: 20,
            search: 'old search',
            is_active: true
          }
        }

        const newFilters = {
          page: 3,
          page_size: 50
        }

        const nextState = coursesReducer(stateWithFilters, setFilters(newFilters))

        expect(nextState.filters).toEqual(newFilters)
      })
    })

    describe('clearError', () => {
      it('should clear error message', () => {
        const stateWithError: CoursesState = {
          ...initialState,
          error: 'Some error occurred'
        }

        const nextState = coursesReducer(stateWithError, clearError())

        expect(nextState.error).toBeNull()
      })

      it('should not affect other state properties', () => {
        const stateWithError: CoursesState = {
          ...initialState,
          error: 'Some error occurred',
          loading: true,
          courses: [{
            id: 'course-1',
            name: 'Test Course',
            code: 'TEST-101',
            is_active: true,
            tenant_id: 'tenant-1',
            created_date: '2025-01-01T00:00:00Z'
          }]
        }

        const nextState = coursesReducer(stateWithError, clearError())

        expect(nextState.error).toBeNull()
        expect(nextState.loading).toBe(true)
        expect(nextState.courses).toEqual(stateWithError.courses)
      })
    })

    describe('clearReserves', () => {
      it('should clear reserves array', () => {
        const stateWithReserves: CoursesState = {
          ...initialState,
          reserves: [
            {
              id: 'reserve-1',
              course_id: 'course-1',
              item_id: 'item-1',
              tenant_id: 'tenant-1',
              created_date: '2025-01-01T00:00:00Z'
            },
            {
              id: 'reserve-2',
              course_id: 'course-1',
              item_id: 'item-2',
              tenant_id: 'tenant-1',
              created_date: '2025-01-02T00:00:00Z'
            }
          ]
        }

        const nextState = coursesReducer(stateWithReserves, clearReserves())

        expect(nextState.reserves).toEqual([])
      })

      it('should not affect other state properties', () => {
        const stateWithReserves: CoursesState = {
          ...initialState,
          reserves: [{
            id: 'reserve-1',
            course_id: 'course-1',
            item_id: 'item-1',
            tenant_id: 'tenant-1',
            created_date: '2025-01-01T00:00:00Z'
          }],
          selectedCourse: {
            id: 'course-1',
            name: 'Test Course',
            code: 'TEST-101',
            is_active: true,
            tenant_id: 'tenant-1',
            created_date: '2025-01-01T00:00:00Z'
          }
        }

        const nextState = coursesReducer(stateWithReserves, clearReserves())

        expect(nextState.reserves).toEqual([])
        expect(nextState.selectedCourse).toEqual(stateWithReserves.selectedCourse)
      })
    })
  })

  describe('fetchCourses async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = coursesReducer(
        initialState,
        fetchCourses.pending('requestId', {})
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should set courses and meta when fulfilled', () => {
      const mockCourses: Course[] = [
        {
          id: 'course-1',
          name: 'Introduction to Programming',
          code: 'CS-101',
          department_id: 'dept-cs',
          term: 'Fall 2025',
          is_active: true,
          tenant_id: 'tenant-1',
          created_date: '2025-01-01T00:00:00Z'
        },
        {
          id: 'course-2',
          name: 'Data Structures',
          code: 'CS-201',
          department_id: 'dept-cs',
          term: 'Spring 2025',
          is_active: true,
          tenant_id: 'tenant-1',
          created_date: '2025-01-02T00:00:00Z'
        }
      ]

      const mockMeta: PaginationMeta = {
        page: 1,
        page_size: 20,
        total_items: 2,
        total_pages: 1
      }

      const mockResponse = {
        data: mockCourses,
        meta: mockMeta
      }

      const nextState = coursesReducer(
        { ...initialState, loading: true },
        fetchCourses.fulfilled(mockResponse, 'requestId', {})
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.courses).toEqual(mockCourses)
      expect(nextState.meta).toEqual(mockMeta)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to fetch courses'

      const nextState = coursesReducer(
        { ...initialState, loading: true },
        fetchCourses.rejected(new Error(errorMessage), 'requestId', {}, errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })

    it('should use default error message when error message not provided', () => {
      const nextState = coursesReducer(
        { ...initialState, loading: true },
        fetchCourses.rejected(new Error(), 'requestId', {})
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe('Failed to fetch courses')
    })
  })

  describe('fetchCourseById async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = coursesReducer(
        initialState,
        fetchCourseById.pending('requestId', 'course-123')
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should set selectedCourse when fulfilled', () => {
      const mockCourse: Course = {
        id: 'course-123',
        name: 'Advanced Database Systems',
        code: 'CS-401',
        department_id: 'dept-cs',
        term: 'Fall 2025',
        start_date: '2025-09-01',
        end_date: '2025-12-15',
        instructor_id: 'instructor-1',
        is_active: true,
        description: 'Advanced course on database systems',
        tenant_id: 'tenant-1',
        created_date: '2025-01-01T00:00:00Z',
        updated_date: '2025-01-05T00:00:00Z'
      }

      const nextState = coursesReducer(
        { ...initialState, loading: true },
        fetchCourseById.fulfilled(mockCourse, 'requestId', 'course-123')
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.selectedCourse).toEqual(mockCourse)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to fetch course'

      const nextState = coursesReducer(
        { ...initialState, loading: true },
        fetchCourseById.rejected(new Error(errorMessage), 'requestId', 'course-123', errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('createCourse async thunk', () => {
    it('should set loading to true when pending', () => {
      const courseData = {
        name: 'New Course',
        code: 'NEW-101',
        is_active: true
      }

      const nextState = coursesReducer(
        initialState,
        createCourse.pending('requestId', courseData)
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should add new course to the beginning of courses array when fulfilled', () => {
      const existingCourses: Course[] = [
        {
          id: 'course-1',
          name: 'Existing Course',
          code: 'OLD-101',
          is_active: true,
          tenant_id: 'tenant-1',
          created_date: '2025-01-01T00:00:00Z'
        }
      ]

      const newCourse: Course = {
        id: 'course-new',
        name: 'New Course',
        code: 'NEW-101',
        department_id: 'dept-1',
        term: 'Fall 2025',
        is_active: true,
        tenant_id: 'tenant-1',
        created_date: '2025-01-10T00:00:00Z'
      }

      const stateWithCourses: CoursesState = {
        ...initialState,
        courses: existingCourses,
        loading: true
      }

      const nextState = coursesReducer(
        stateWithCourses,
        createCourse.fulfilled(newCourse, 'requestId', { name: 'New Course', code: 'NEW-101' })
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.courses).toHaveLength(2)
      expect(nextState.courses[0]).toEqual(newCourse)
      expect(nextState.courses[1]).toEqual(existingCourses[0])
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to create course'

      const nextState = coursesReducer(
        { ...initialState, loading: true },
        createCourse.rejected(
          new Error(errorMessage),
          'requestId',
          { name: 'New Course', code: 'NEW-101' },
          errorMessage
        )
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('updateCourse async thunk', () => {
    it('should set loading to true when pending', () => {
      const updateData = {
        courseId: 'course-123',
        courseData: { name: 'Updated Course' }
      }

      const nextState = coursesReducer(
        initialState,
        updateCourse.pending('requestId', updateData)
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should update course in courses array when fulfilled', () => {
      const courses: Course[] = [
        {
          id: 'course-1',
          name: 'Course One',
          code: 'C1-101',
          is_active: true,
          tenant_id: 'tenant-1',
          created_date: '2025-01-01T00:00:00Z'
        },
        {
          id: 'course-2',
          name: 'Course Two',
          code: 'C2-101',
          is_active: true,
          tenant_id: 'tenant-1',
          created_date: '2025-01-02T00:00:00Z'
        }
      ]

      const updatedCourse: Course = {
        id: 'course-1',
        name: 'Updated Course One',
        code: 'C1-101',
        is_active: false,
        tenant_id: 'tenant-1',
        created_date: '2025-01-01T00:00:00Z',
        updated_date: '2025-01-15T00:00:00Z'
      }

      const stateWithCourses: CoursesState = {
        ...initialState,
        courses,
        loading: true
      }

      const nextState = coursesReducer(
        stateWithCourses,
        updateCourse.fulfilled(
          updatedCourse,
          'requestId',
          { courseId: 'course-1', courseData: { name: 'Updated Course One' } }
        )
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.courses[0]).toEqual(updatedCourse)
      expect(nextState.courses[1]).toEqual(courses[1])
      expect(nextState.error).toBeNull()
    })

    it('should update selectedCourse if it matches the updated course', () => {
      const course: Course = {
        id: 'course-123',
        name: 'Original Course',
        code: 'C-101',
        is_active: true,
        tenant_id: 'tenant-1',
        created_date: '2025-01-01T00:00:00Z'
      }

      const updatedCourse: Course = {
        ...course,
        name: 'Updated Course',
        updated_date: '2025-01-15T00:00:00Z'
      }

      const stateWithSelectedCourse: CoursesState = {
        ...initialState,
        courses: [course],
        selectedCourse: course,
        loading: true
      }

      const nextState = coursesReducer(
        stateWithSelectedCourse,
        updateCourse.fulfilled(
          updatedCourse,
          'requestId',
          { courseId: 'course-123', courseData: { name: 'Updated Course' } }
        )
      )

      expect(nextState.selectedCourse).toEqual(updatedCourse)
      expect(nextState.courses[0]).toEqual(updatedCourse)
    })

    it('should not update selectedCourse if it does not match', () => {
      const course1: Course = {
        id: 'course-1',
        name: 'Course One',
        code: 'C1-101',
        is_active: true,
        tenant_id: 'tenant-1',
        created_date: '2025-01-01T00:00:00Z'
      }

      const course2: Course = {
        id: 'course-2',
        name: 'Course Two',
        code: 'C2-101',
        is_active: true,
        tenant_id: 'tenant-1',
        created_date: '2025-01-02T00:00:00Z'
      }

      const updatedCourse1: Course = {
        ...course1,
        name: 'Updated Course One',
        updated_date: '2025-01-15T00:00:00Z'
      }

      const stateWithSelectedCourse: CoursesState = {
        ...initialState,
        courses: [course1, course2],
        selectedCourse: course2,
        loading: true
      }

      const nextState = coursesReducer(
        stateWithSelectedCourse,
        updateCourse.fulfilled(
          updatedCourse1,
          'requestId',
          { courseId: 'course-1', courseData: { name: 'Updated Course One' } }
        )
      )

      expect(nextState.selectedCourse).toEqual(course2)
      expect(nextState.courses[0]).toEqual(updatedCourse1)
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to update course'

      const nextState = coursesReducer(
        { ...initialState, loading: true },
        updateCourse.rejected(
          new Error(errorMessage),
          'requestId',
          { courseId: 'course-123', courseData: {} },
          errorMessage
        )
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('deleteCourse async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = coursesReducer(
        initialState,
        deleteCourse.pending('requestId', 'course-123')
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should remove course from courses array when fulfilled', () => {
      const courses: Course[] = [
        {
          id: 'course-1',
          name: 'Course One',
          code: 'C1-101',
          is_active: true,
          tenant_id: 'tenant-1',
          created_date: '2025-01-01T00:00:00Z'
        },
        {
          id: 'course-2',
          name: 'Course Two',
          code: 'C2-101',
          is_active: true,
          tenant_id: 'tenant-1',
          created_date: '2025-01-02T00:00:00Z'
        },
        {
          id: 'course-3',
          name: 'Course Three',
          code: 'C3-101',
          is_active: true,
          tenant_id: 'tenant-1',
          created_date: '2025-01-03T00:00:00Z'
        }
      ]

      const stateWithCourses: CoursesState = {
        ...initialState,
        courses,
        loading: true
      }

      const nextState = coursesReducer(
        stateWithCourses,
        deleteCourse.fulfilled('course-2', 'requestId', 'course-2')
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.courses).toHaveLength(2)
      expect(nextState.courses.find(c => c.id === 'course-2')).toBeUndefined()
      expect(nextState.courses[0].id).toBe('course-1')
      expect(nextState.courses[1].id).toBe('course-3')
      expect(nextState.error).toBeNull()
    })

    it('should clear selectedCourse if it matches the deleted course', () => {
      const course: Course = {
        id: 'course-123',
        name: 'Course to Delete',
        code: 'C-101',
        is_active: true,
        tenant_id: 'tenant-1',
        created_date: '2025-01-01T00:00:00Z'
      }

      const stateWithSelectedCourse: CoursesState = {
        ...initialState,
        courses: [course],
        selectedCourse: course,
        loading: true
      }

      const nextState = coursesReducer(
        stateWithSelectedCourse,
        deleteCourse.fulfilled('course-123', 'requestId', 'course-123')
      )

      expect(nextState.selectedCourse).toBeNull()
      expect(nextState.courses).toHaveLength(0)
    })

    it('should not clear selectedCourse if it does not match the deleted course', () => {
      const course1: Course = {
        id: 'course-1',
        name: 'Course One',
        code: 'C1-101',
        is_active: true,
        tenant_id: 'tenant-1',
        created_date: '2025-01-01T00:00:00Z'
      }

      const course2: Course = {
        id: 'course-2',
        name: 'Course Two',
        code: 'C2-101',
        is_active: true,
        tenant_id: 'tenant-1',
        created_date: '2025-01-02T00:00:00Z'
      }

      const stateWithSelectedCourse: CoursesState = {
        ...initialState,
        courses: [course1, course2],
        selectedCourse: course2,
        loading: true
      }

      const nextState = coursesReducer(
        stateWithSelectedCourse,
        deleteCourse.fulfilled('course-1', 'requestId', 'course-1')
      )

      expect(nextState.selectedCourse).toEqual(course2)
      expect(nextState.courses).toHaveLength(1)
      expect(nextState.courses[0]).toEqual(course2)
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to delete course'

      const nextState = coursesReducer(
        { ...initialState, loading: true },
        deleteCourse.rejected(new Error(errorMessage), 'requestId', 'course-123', errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('fetchCourseReserves async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = coursesReducer(
        initialState,
        fetchCourseReserves.pending('requestId', 'course-123')
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should set reserves when fulfilled', () => {
      const mockReserves: Reserve[] = [
        {
          id: 'reserve-1',
          course_id: 'course-123',
          item_id: 'item-1',
          reserve_type: 'physical',
          loan_period: '2 hours',
          tenant_id: 'tenant-1',
          created_date: '2025-01-01T00:00:00Z'
        },
        {
          id: 'reserve-2',
          course_id: 'course-123',
          item_id: 'item-2',
          reserve_type: 'digital',
          loan_period: '24 hours',
          tenant_id: 'tenant-1',
          created_date: '2025-01-02T00:00:00Z'
        }
      ]

      const nextState = coursesReducer(
        { ...initialState, loading: true },
        fetchCourseReserves.fulfilled(mockReserves, 'requestId', 'course-123')
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.reserves).toEqual(mockReserves)
      expect(nextState.error).toBeNull()
    })

    it('should replace existing reserves when fulfilled', () => {
      const oldReserves: Reserve[] = [
        {
          id: 'reserve-old',
          course_id: 'course-123',
          item_id: 'item-old',
          tenant_id: 'tenant-1',
          created_date: '2025-01-01T00:00:00Z'
        }
      ]

      const newReserves: Reserve[] = [
        {
          id: 'reserve-new',
          course_id: 'course-123',
          item_id: 'item-new',
          tenant_id: 'tenant-1',
          created_date: '2025-01-10T00:00:00Z'
        }
      ]

      const stateWithReserves: CoursesState = {
        ...initialState,
        reserves: oldReserves,
        loading: true
      }

      const nextState = coursesReducer(
        stateWithReserves,
        fetchCourseReserves.fulfilled(newReserves, 'requestId', 'course-123')
      )

      expect(nextState.reserves).toEqual(newReserves)
      expect(nextState.reserves).not.toEqual(oldReserves)
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to fetch reserves'

      const nextState = coursesReducer(
        { ...initialState, loading: true },
        fetchCourseReserves.rejected(new Error(errorMessage), 'requestId', 'course-123', errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('createCourseReserve async thunk', () => {
    it('should set loading to true when pending', () => {
      const reserveData = {
        courseId: 'course-123',
        reserveData: {
          item_id: 'item-1',
          reserve_type: 'physical'
        }
      }

      const nextState = coursesReducer(
        initialState,
        createCourseReserve.pending('requestId', reserveData)
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should add new reserve to reserves array when fulfilled', () => {
      const existingReserves: Reserve[] = [
        {
          id: 'reserve-1',
          course_id: 'course-123',
          item_id: 'item-1',
          tenant_id: 'tenant-1',
          created_date: '2025-01-01T00:00:00Z'
        }
      ]

      const newReserve: Reserve = {
        id: 'reserve-2',
        course_id: 'course-123',
        item_id: 'item-2',
        reserve_type: 'digital',
        loan_period: '24 hours',
        tenant_id: 'tenant-1',
        created_date: '2025-01-10T00:00:00Z'
      }

      const stateWithReserves: CoursesState = {
        ...initialState,
        reserves: existingReserves,
        loading: true
      }

      const nextState = coursesReducer(
        stateWithReserves,
        createCourseReserve.fulfilled(
          newReserve,
          'requestId',
          { courseId: 'course-123', reserveData: { item_id: 'item-2' } }
        )
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.reserves).toHaveLength(2)
      expect(nextState.reserves[1]).toEqual(newReserve)
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to create reserve'

      const nextState = coursesReducer(
        { ...initialState, loading: true },
        createCourseReserve.rejected(
          new Error(errorMessage),
          'requestId',
          { courseId: 'course-123', reserveData: { item_id: 'item-1' } },
          errorMessage
        )
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('deleteCourseReserve async thunk', () => {
    it('should set loading to true when pending', () => {
      const nextState = coursesReducer(
        initialState,
        deleteCourseReserve.pending('requestId', 'reserve-123')
      )

      expect(nextState.loading).toBe(true)
      expect(nextState.error).toBeNull()
    })

    it('should remove reserve from reserves array when fulfilled', () => {
      const reserves: Reserve[] = [
        {
          id: 'reserve-1',
          course_id: 'course-123',
          item_id: 'item-1',
          tenant_id: 'tenant-1',
          created_date: '2025-01-01T00:00:00Z'
        },
        {
          id: 'reserve-2',
          course_id: 'course-123',
          item_id: 'item-2',
          tenant_id: 'tenant-1',
          created_date: '2025-01-02T00:00:00Z'
        },
        {
          id: 'reserve-3',
          course_id: 'course-123',
          item_id: 'item-3',
          tenant_id: 'tenant-1',
          created_date: '2025-01-03T00:00:00Z'
        }
      ]

      const stateWithReserves: CoursesState = {
        ...initialState,
        reserves,
        loading: true
      }

      const nextState = coursesReducer(
        stateWithReserves,
        deleteCourseReserve.fulfilled('reserve-2', 'requestId', 'reserve-2')
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.reserves).toHaveLength(2)
      expect(nextState.reserves.find(r => r.id === 'reserve-2')).toBeUndefined()
      expect(nextState.reserves[0].id).toBe('reserve-1')
      expect(nextState.reserves[1].id).toBe('reserve-3')
      expect(nextState.error).toBeNull()
    })

    it('should set error and clear loading when rejected', () => {
      const errorMessage = 'Failed to delete reserve'

      const nextState = coursesReducer(
        { ...initialState, loading: true },
        deleteCourseReserve.rejected(new Error(errorMessage), 'requestId', 'reserve-123', errorMessage)
      )

      expect(nextState.loading).toBe(false)
      expect(nextState.error).toBe(errorMessage)
    })
  })

  describe('initial state', () => {
    it('should return the initial state when no action is provided', () => {
      const state = coursesReducer(undefined, { type: 'unknown' })

      expect(state).toEqual(initialState)
    })

    it('should have correct default values', () => {
      const state = coursesReducer(undefined, { type: 'unknown' })

      expect(state.courses).toEqual([])
      expect(state.selectedCourse).toBeNull()
      expect(state.reserves).toEqual([])
      expect(state.loading).toBe(false)
      expect(state.error).toBeNull()
      expect(state.meta).toBeNull()
      expect(state.filters).toEqual({
        page: 1,
        page_size: 20,
        search: undefined,
        is_active: undefined,
        term: undefined
      })
    })
  })

  describe('complex state transitions', () => {
    it('should handle multiple actions in sequence', () => {
      let state = initialState

      // Add some courses
      const courses: Course[] = [
        {
          id: 'course-1',
          name: 'Course One',
          code: 'C1-101',
          is_active: true,
          tenant_id: 'tenant-1',
          created_date: '2025-01-01T00:00:00Z'
        }
      ]

      const meta: PaginationMeta = {
        page: 1,
        page_size: 20,
        total_items: 1,
        total_pages: 1
      }

      state = coursesReducer(
        state,
        fetchCourses.fulfilled({ data: courses, meta }, 'requestId', {})
      )
      expect(state.courses).toHaveLength(1)

      // Set a selected course
      state = coursesReducer(state, setSelectedCourse(courses[0]))
      expect(state.selectedCourse).toEqual(courses[0])

      // Update filters
      state = coursesReducer(state, setFilters({ page: 2, search: 'test' }))
      expect(state.filters.page).toBe(2)
      expect(state.filters.search).toBe('test')

      // Clear error
      state = coursesReducer(state, clearError())
      expect(state.error).toBeNull()
    })

    it('should maintain state integrity during failed operations', () => {
      const courses: Course[] = [
        {
          id: 'course-1',
          name: 'Course One',
          code: 'C1-101',
          is_active: true,
          tenant_id: 'tenant-1',
          created_date: '2025-01-01T00:00:00Z'
        }
      ]

      const meta: PaginationMeta = {
        page: 1,
        page_size: 20,
        total_items: 1,
        total_pages: 1
      }

      let state: CoursesState = {
        ...initialState,
        courses,
        meta,
        selectedCourse: courses[0]
      }

      // Try to update a course but fail
      state = coursesReducer(
        { ...state, loading: true },
        updateCourse.rejected(
          new Error('Update failed'),
          'requestId',
          { courseId: 'course-1', courseData: {} },
          'Update failed'
        )
      )

      expect(state.error).toBe('Update failed')
      expect(state.loading).toBe(false)
      expect(state.courses).toEqual(courses) // Original data preserved
      expect(state.selectedCourse).toEqual(courses[0]) // Selected course preserved
    })

    it('should handle clearing and repopulating reserves', () => {
      const reserves: Reserve[] = [
        {
          id: 'reserve-1',
          course_id: 'course-1',
          item_id: 'item-1',
          tenant_id: 'tenant-1',
          created_date: '2025-01-01T00:00:00Z'
        }
      ]

      let state: CoursesState = {
        ...initialState,
        reserves
      }

      // Clear reserves
      state = coursesReducer(state, clearReserves())
      expect(state.reserves).toEqual([])

      // Fetch new reserves
      const newReserves: Reserve[] = [
        {
          id: 'reserve-2',
          course_id: 'course-1',
          item_id: 'item-2',
          tenant_id: 'tenant-1',
          created_date: '2025-01-02T00:00:00Z'
        }
      ]

      state = coursesReducer(
        state,
        fetchCourseReserves.fulfilled(newReserves, 'requestId', 'course-1')
      )
      expect(state.reserves).toEqual(newReserves)
    })
  })
})
