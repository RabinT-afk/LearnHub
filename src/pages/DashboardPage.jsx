import { useCallback, useMemo, useState } from 'react';
import { useCourses } from '../hooks/useCourses';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useEnrolments } from '../context/EnrolmentContext';
import { useToast } from '../context/ToastContext';
import { PageHeader } from '../components/layout/PageHeader';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { StatCard } from '../components/ui/StatCard';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/StatusStates';
import { EnrolledCourseCard } from '../features/dashboard/EnrolledCourseCard';
import { CompletionRing, ProgressChart } from '../features/dashboard/ProgressChart';
import { formatMinutes, getProgress } from '../utils/progress';

const TABS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'In progress' },
  { value: 'done', label: 'Completed' },
];

export default function DashboardPage() {
  useDocumentTitle('My learning');
  const { courses, isLoading, error, retry } = useCourses();
  const { enrolments, toggleLesson, unenrol } = useEnrolments();
  const { notify } = useToast();
  const [tab, setTab] = useState('all');
  const [pendingUnenrol, setPendingUnenrol] = useState(null);

  // Join enrolment state with course data and work out progress once per change.
  const items = useMemo(
    () =>
      courses
        .filter((c) => enrolments[c.id])
        .map((course) => ({
          course,
          enrolment: enrolments[course.id],
          progress: getProgress(course, enrolments[course.id].completedLessons),
        })),
    [courses, enrolments],
  );

  const stats = useMemo(() => {
    const totalLessons = items.reduce((s, i) => s + i.progress.total, 0);
    const doneLessons = items.reduce((s, i) => s + i.progress.completed, 0);
    return {
      enrolled: items.length,
      completed: items.filter((i) => i.progress.percent === 100).length,
      doneLessons,
      totalLessons,
      remaining: items.reduce((s, i) => s + i.progress.remainingMinutes, 0),
      overall: totalLessons ? Math.round((doneLessons / totalLessons) * 100) : 0,
    };
  }, [items]);

  const visible = items.filter(({ progress }) =>
    tab === 'all' ? true : tab === 'done' ? progress.percent === 100 : progress.percent < 100,
  );

  const handleToggle = useCallback((courseId, lessonId) => toggleLesson(courseId, lessonId), [toggleLesson]);

  function confirmUnenrol() {
    unenrol(pendingUnenrol.id);
    notify(`You've left ${pendingUnenrol.title}.`, 'info');
    setPendingUnenrol(null);
  }

  if (isLoading) return <LoadingState label="Loading your courses…" />;
  if (error) {
    return (
      <div className="container">
        <ErrorState message={error.message} onRetry={retry} />
      </div>
    );
  }

  return (
    <div className="container">
      <PageHeader title="My learning" intro="Tick off lessons as you finish them to track your progress." />

      {items.length === 0 ? (
        <EmptyState
          title="You haven't enrolled in any courses yet"
          message="Browse the catalogue to find your first course."
          action={<Button to="/courses">Browse courses</Button>}
        />
      ) : (
        <>
          <section aria-labelledby="overview-heading" className="overview">
            <h2 id="overview-heading" className="visually-hidden">
              Overview
            </h2>
            <dl className="stats">
              <StatCard label="Enrolled" value={stats.enrolled} />
              <StatCard label="Completed" value={stats.completed} />
              <StatCard label="Lessons done" value={`${stats.doneLessons}/${stats.totalLessons}`} />
              <StatCard label="Time left" value={formatMinutes(stats.remaining)} />
            </dl>
            <div className="card overview__chart">
              <CompletionRing percent={stats.overall} />
              <ProgressChart
                items={items.map((i) => ({ id: i.course.id, title: i.course.title, percent: i.progress.percent }))}
              />
            </div>
          </section>

          <section aria-labelledby="courses-heading" className="section">
            <div className="section__head">
              <h2 id="courses-heading">Your courses</h2>
              <div className="segmented" role="group" aria-label="Filter your courses">
                {TABS.map((t) => (
                  <button key={t.value} type="button" aria-pressed={tab === t.value} onClick={() => setTab(t.value)}>
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {visible.length === 0 ? (
              <p className="muted">No courses in this view.</p>
            ) : (
              <div className="enrolled-list">
                {visible.map(({ course, enrolment, progress }) => (
                  <EnrolledCourseCard
                    key={course.id}
                    course={course}
                    enrolment={enrolment}
                    progress={progress}
                    onToggleLesson={handleToggle}
                    onRequestUnenrol={setPendingUnenrol}
                  />
                ))}
              </div>
            )}
          </section>
        </>
      )}

      <Modal
        isOpen={Boolean(pendingUnenrol)}
        onClose={() => setPendingUnenrol(null)}
        title="Leave this course?"
        footer={
          <>
            <Button variant="secondary" onClick={() => setPendingUnenrol(null)}>
              Keep course
            </Button>
            <Button variant="danger" onClick={confirmUnenrol}>
              Unenrol
            </Button>
          </>
        }
      >
        <p>
          You'll lose your progress in <strong>{pendingUnenrol?.title}</strong>. This can't be undone.
        </p>
      </Modal>
    </div>
  );
}
