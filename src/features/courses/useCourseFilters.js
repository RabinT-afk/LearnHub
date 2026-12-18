
import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';

export const SORT_OPTIONS = [
  { value: 'popular', label: 'Most popular' },
  { value: 'rating', label: 'Highest rated' },
  { value: 'shortest', label: 'Shortest first' },
  { value: 'title', label: 'A to Z' },
];

export const DURATION_OPTIONS = [
  { value: 'all', label: 'All durations' },
  { value: 'up-to-3', label: '3 hours or less' },
  { value: '3-to-3.5', label: 'More than 3 to 3.5 hours' },
  { value: 'over-3.5', label: 'More than 3.5 hours' },
];

const SORTERS = {
  popular: (a, b) => b.students - a.students,
  rating: (a, b) => b.rating - a.rating,
  shortest: (a, b) => a.durationHours - b.durationHours,
  title: (a, b) => a.title.localeCompare(b.title),
};

function matchesDuration(course, duration) {
  switch (duration) {
    case 'up-to-3':
      return course.durationHours <= 3;

    case '3-to-3.5':
      return course.durationHours > 3 && course.durationHours <= 3.5;

    case 'over-3.5':
      return course.durationHours > 3.5;

    default:
      return true;
  }
}

export function useCourseFilters(courses) {
  const [params, setParams] = useSearchParams();

  const filters = {
    q: params.get('q') ?? '',
    category: params.get('category') ?? 'all',
    level: params.get('level') ?? 'all',
    duration: params.get('duration') ?? 'all',
    sort: params.get('sort') ?? 'popular',
  };

  const setFilter = useCallback(
    (key, value) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);

          if (!value || value === 'all' || (key === 'sort' && value === 'popular')) {
            next.delete(key);
          } else {
            next.set(key, value);
          }

          return next;
        },
        { replace: true },
      );
    },
    [setParams],
  );

  const clearFilters = useCallback(
    () => setParams({}, { replace: true }),
    [setParams],
  );

  const debouncedQuery = useDebouncedValue(filters.q, 200);

  const categories = useMemo(
    () => [...new Set(courses.map((c) => c.category))].sort(),
    [courses],
  );

  const results = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();

    return courses
      .filter((c) => filters.category === 'all' || c.category === filters.category)
      .filter((c) => filters.level === 'all' || c.level === filters.level)
      .filter((c) => matchesDuration(c, filters.duration))
      .filter(
        (c) =>
          !q ||
          c.title.toLowerCase().includes(q) ||
          c.summary.toLowerCase().includes(q) ||
          c.instructor.toLowerCase().includes(q),
      )
      .sort(SORTERS[filters.sort] ?? SORTERS.popular);
  }, [
    courses,
    debouncedQuery,
    filters.category,
    filters.level,
    filters.duration,
    filters.sort,
  ]);

  const isFiltered = Boolean(
    filters.q ||
    filters.category !== 'all' ||
    filters.level !== 'all' ||
    filters.duration !== 'all',
  );

  return {
    filters,
    setFilter,
    clearFilters,
    categories,
    results,
    isFiltered,
  };
}
