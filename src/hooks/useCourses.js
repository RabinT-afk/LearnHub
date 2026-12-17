import { useCallback } from 'react';
import { clearCourseCache, fetchCourseById, fetchCourses } from '../api/courses';
import { useAsync } from './useAsync';

export function useCourses() {
  const result = useAsync((signal) => fetchCourses({ signal }), []);
  const { retry } = result;
  const retryFresh = useCallback(() => {
    clearCourseCache();
    retry();
  }, [retry]);
  return { ...result, courses: result.data ?? [], retry: retryFresh };
}

export function useCourse(courseId) {
  const result = useAsync((signal) => fetchCourseById(courseId, { signal }), [courseId]);
  const { retry } = result;
  const retryFresh = useCallback(() => {
    clearCourseCache();
    retry();
  }, [retry]);
  return { ...result, course: result.data, retry: retryFresh };
}
