import { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Badge } from '../../components/ui/Badge';
import { formatDate, formatMinutes } from '../../utils/progress';
import { LessonChecklist } from './LessonChecklist';

export const EnrolledCourseCard = memo(function EnrolledCourseCard({
  course,
  enrolment,
  progress,
  onToggleLesson,
  onRequestUnenrol,
}) {
  const [expanded, setExpanded] = useState(false);
  const panelId = `lessons-${course.id}`;
  const isComplete = progress.percent === 100;

  return (
    <article className="card enrolled-card">
      <div className="enrolled-card__head">
        <div>
          <h3 className="enrolled-card__title">
            <Link to={`/courses/${course.id}`}>{course.title}</Link>
          </h3>
          <p className="enrolled-card__meta">
            Enrolled {formatDate(enrolment.enrolledAt)} ·{' '}
            {enrolment.studyMode === 'weekly' ? 'Weekly cohort' : 'Self-paced'} · {enrolment.weeklyHours} h/week
          </p>
        </div>
        {isComplete ? <Badge tone="green">Completed</Badge> : <Badge tone="blue">In progress</Badge>}
      </div>

      <ProgressBar value={progress.percent} label={`${course.title} progress`} />
      <div className="enrolled-card__progress-info">
  <p className="enrolled-card__summary">
    {progress.completed} of {progress.total} lessons completed
  </p>

  <p className="enrolled-card__percentage">
    {progress.percent}% complete
  </p>

  {!isComplete && (
    <p className="enrolled-card__remaining">
      {formatMinutes(progress.remainingMinutes)} remaining
    </p>
  )}
</div>

      <div className="enrolled-card__actions">
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? 'Hide lessons' : 'Show lessons'}
        </button>
        <button type="button" className="link-btn link-btn--danger" onClick={() => onRequestUnenrol(course)}>
          Unenrol<span className="visually-hidden"> from {course.title}</span>
        </button>
      </div>

      {expanded && (
        <div id={panelId}>
          <LessonChecklist
            course={course}
            completedLessons={enrolment.completedLessons}
            onToggle={(lessonId) => onToggleLesson(course.id, lessonId)}
          />
        </div>
      )}
    </article>
  );
});
