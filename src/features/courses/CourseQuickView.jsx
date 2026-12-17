import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { LevelBadge } from '../../components/ui/Badge';
import { useEnrolments } from '../../context/EnrolmentContext';

export function CourseQuickView({ course, onClose }) {
  const { isEnrolled } = useEnrolments();
  const enrolled = course ? isEnrolled(course.id) : false;

  return (
    <Modal
      isOpen={Boolean(course)}
      onClose={onClose}
      title={course?.title ?? ''}
      footer={
        course && (
          <>
            <Button variant="secondary" to={`/courses/${course.id}`}>
              Full details
            </Button>
            {enrolled ? (
              <Button to="/dashboard">Go to my learning</Button>
            ) : (
              <Button to={`/courses/${course.id}/enrol`}>Enrol now</Button>
            )}
          </>
        )
      }
    >
      {course && (
        <>
          <p className="quick-view__meta">
            <LevelBadge level={course.level} /> {course.category} · {course.durationHours} hours · taught by{' '}
            {course.instructor}
          </p>
          <p>{course.description}</p>
          <h3 className="h4">You will learn</h3>
          <ul className="tick-list">
            {course.outcomes.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </>
      )}
    </Modal>
  );
}
