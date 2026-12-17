import { useState } from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import { ErrorState, EmptyState, SkeletonGrid } from '../components/ui/StatusStates';
import { Button } from '../components/ui/Button';
import { useCourses } from '../hooks/useCourses';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useEnrolments } from '../context/EnrolmentContext';
import { CourseFilters } from '../features/courses/CourseFilters';
import { CourseCard } from '../features/courses/CourseCard';
import { CourseQuickView } from '../features/courses/CourseQuickView';
import { useCourseFilters } from '../features/courses/useCourseFilters';

export default function CoursesPage() {
  useDocumentTitle('Courses');
  const { courses, isLoading, error, retry } = useCourses();
  const { isEnrolled } = useEnrolments();
  const { filters, setFilter, clearFilters, categories, results, isFiltered } = useCourseFilters(courses);
  const [quickViewCourse, setQuickViewCourse] = useState(null);

  return (
    <div className="container">
      <PageHeader title="Course catalogue" intro="Search and filter courses by topic, level and length." />

      <CourseFilters
        filters={filters}
        onChange={setFilter}
        categories={categories}
        onClear={clearFilters}
        isFiltered={isFiltered}
      />

      {isLoading && <SkeletonGrid />}
      {error && <ErrorState title="We couldn't load courses" message={error.message} onRetry={retry} />}

      {!isLoading && !error && (
        <>
          <p className="results-count" role="status">
            Showing {results.length} of {courses.length} courses
          </p>
          {results.length === 0 ? (
            <EmptyState
              title="No courses match your filters"
              message="Try a different search term or clear the filters."
              action={
                <Button variant="secondary" onClick={clearFilters}>
                  Clear filters
                </Button>
              }
            />
          ) : (
            <div className="course-grid">
              {results.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  isEnrolled={isEnrolled(course.id)}
                  onQuickView={setQuickViewCourse}
                />
              ))}
            </div>
          )}
        </>
      )}

      <CourseQuickView course={quickViewCourse} onClose={() => setQuickViewCourse(null)} />
    </div>
  );
}
