import { ApiError, getJson, postJson } from './client';

// The catalogue is cached in memory so moving between pages does not
// re-download it. clearCourseCache() is used by "Try again" buttons.
let cache = null;

export async function fetchCourses({ signal } = {}) {
  if (cache) return cache;
  const courses = await getJson('courses.json', { signal });
  cache = courses;
  return courses;
}

export async function fetchCourseById(id, { signal } = {}) {
  const courses = await fetchCourses({ signal });
  const course = courses.find((c) => c.id === id);
  if (!course) throw new ApiError('We could not find that course.', 404);
  return course;
}

export function clearCourseCache() {
  cache = null;
}

export function submitEnrolment(payload) {
  return postJson('enrolments', payload);
}
