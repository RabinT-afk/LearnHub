import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Badge, LevelBadge } from '../../components/ui/Badge';

/**
 * Memoised: in a grid of many cards, typing in the search box should not
 * re-render cards whose props have not changed.
 */
export const CourseCard = memo(function CourseCard({ course, isEnrolled, onQuickView }) {
  return (
    <article className="card course-card">
      <div className="course-card__meta">
        <span className="course-card__category">{course.category}</span>
        <LevelBadge level={course.level} />
      </div>
      <h3 className="course-card__title">
        <Link to={`/courses/${course.id}`} className="course-card__link">
          {course.title}
        </Link>
      </h3>
      <p className="course-card__summary">{course.summary}</p>
      <ul className="course-card__facts" aria-label="Course facts">
        <li>
          <span aria-hidden="true">★</span> {course.rating.toFixed(1)}
          <span className="visually-hidden"> out of 5 rating</span>
        </li>
        <li>{course.durationHours} hours</li>
        <li>{course.students.toLocaleString()} learners</li>
      </ul>
      <div className="course-card__footer">
        {isEnrolled ? (
          <Badge tone="blue">Enrolled</Badge>
        ) : (
          <span className="course-card__instructor">{course.instructor}</span>
        )}
        <button type="button" className="link-btn" onClick={() => onQuickView(course)}>
          Quick view<span className="visually-hidden"> of {course.title}</span>
        </button>
      </div>
    </article>
  );
});
