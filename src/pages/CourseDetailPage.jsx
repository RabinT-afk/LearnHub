import { Link, useParams } from 'react-router-dom';
import { useCourse } from '../hooks/useCourses';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useEnrolments } from '../context/EnrolmentContext';
import { ErrorState, LoadingState } from '../components/ui/StatusStates';
import { Button } from '../components/ui/Button';
import { LevelBadge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { CourseSyllabus } from '../features/courses/CourseSyllabus';
import { getLessons, getProgress } from '../utils/progress';

export default function CourseDetailPage() {
  const { courseId } = useParams();
  const { course, isLoading, error, retry } = useCourse(courseId);
  const { enrolments } = useEnrolments();
  useDocumentTitle(course?.title ?? 'Course');

  if (isLoading) return <LoadingState label="Loading course…" />;
  if (error) {
    const notFound = error.status === 404;
    return (
      <div className="container">
        <ErrorState
          title={notFound ? 'Course not found' : "We couldn't load this course"}
          message={error.message}
          onRetry={notFound ? undefined : retry}
        />
        <p className="center">
          <Link to="/courses">Back to all courses</Link>
        </p>
      </div>
    );
  }

  const enrolment = enrolments[course.id];
  const progress = enrolment ? getProgress(course, enrolment.completedLessons) : null;

  return (
    <div className="container">
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <ol>
          <li>
            <Link to="/courses">Courses</Link>
          </li>
          <li aria-current="page">{course.title}</li>
        </ol>
      </nav>

      <div className="detail">
        <div className="detail__main">
          <p className="page-header__eyebrow">{course.category}</p>
          <h1>{course.title}</h1>
          <p className="detail__lead">{course.description}</p>

          <h2>What you'll learn</h2>
          <ul className="tick-list tick-list--columns">
            {course.outcomes.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>

          <h2>Syllabus</h2>
          <CourseSyllabus modules={course.modules} />
        </div>

        <aside className="detail__aside card" aria-label="Course summary">
          <dl className="facts">
            <div>
              <dt>Level</dt>
              <dd>
                <LevelBadge level={course.level} />
              </dd>
            </div>
            <div>
              <dt>Duration</dt>
              <dd>{course.durationHours} hours</dd>
            </div>
            <div>
              <dt>Lessons</dt>
              <dd>{getLessons(course).length}</dd>
            </div>
            <div>
              <dt>Rating</dt>
              <dd>{course.rating.toFixed(1)} / 5</dd>
            </div>
            <div>
              <dt>Instructor</dt>
              <dd>{course.instructor}</dd>
            </div>
          </dl>

          {enrolment ? (
            <>
              <p className="detail__status">You're enrolled in this course.</p>
              <ProgressBar value={progress.percent} label="Your progress" />
              <Button to="/dashboard" className="btn--block">
                Continue learning
              </Button>
            </>
          ) : (
            <Button to={`/courses/${course.id}/enrol`} size="lg" className="btn--block">
              Enrol in this course
            </Button>
          )}
        </aside>
      </div>
    </div>
  );
}
