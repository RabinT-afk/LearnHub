import { useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { useCourses } from '../hooks/useCourses';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useEnrolments } from '../context/EnrolmentContext';
import { CourseCard } from '../features/courses/CourseCard';
import { ErrorState, SkeletonGrid } from '../components/ui/StatusStates';
import { pluralise } from '../utils/progress';

export default function HomePage() {
  useDocumentTitle('Home');
  const { courses, isLoading, error, retry } = useCourses();
  const { isEnrolled } = useEnrolments();
  const navigate = useNavigate();
  const featured = courses.filter((c) => c.featured);
  const categories = [...new Set(courses.map((c) => c.category))];

  const openCourse = useCallback((course) => navigate(`/courses/${course.id}`), [navigate]);

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <p className="hero__eyebrow">Short, practical courses for working professionals</p>
          <h1 className="hero__title">Learn the skills the industry is hiring for.</h1>
          <p className="hero__intro">
            Find a course, enrol in under a minute, and track every lesson you finish from your personal dashboard.
          </p>
          <div className="hero__actions">
            <Button to="/courses" size="lg">
              Browse courses
            </Button>
            <Button to="/dashboard" variant="ghost" size="lg">
              View my learning
            </Button>
          </div>
        </div>
      </section>

      <div className="container section">
        <h2>Featured courses</h2>
        {isLoading && <SkeletonGrid count={3} />}
        {error && <ErrorState message={error.message} onRetry={retry} />}
        {!isLoading && !error && (
          <div className="course-grid">
            {featured.map((course) => (
              <CourseCard key={course.id} course={course} isEnrolled={isEnrolled(course.id)} onQuickView={openCourse} />
            ))}
          </div>
        )}
      </div>

      {categories.length > 0 && (
        <div className="container section">
          <h2>Explore by category</h2>
          <ul className="category-list">
            {categories.map((category) => (
              <li key={category}>
                <Link className="category-pill" to={`/courses?category=${encodeURIComponent(category)}`}>
                  {category}
                  <span className="category-pill__count">
                    {pluralise(courses.filter((c) => c.category === category).length, 'course')}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
