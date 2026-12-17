import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { useCourse } from '../hooks/useCourses';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useEnrolments } from '../context/EnrolmentContext';
import { useToast } from '../context/ToastContext';
import { submitEnrolment } from '../api/courses';
import { PageHeader } from '../components/layout/PageHeader';
import { ErrorState, LoadingState } from '../components/ui/StatusStates';
import { EnrolmentForm } from '../features/enrolment/EnrolmentForm';

export default function EnrolPage() {
  const { courseId } = useParams();
  const { course, isLoading, error, retry } = useCourse(courseId);
  const { enrol, isEnrolled } = useEnrolments();
  const { notify } = useToast();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  useDocumentTitle(course ? `Enrol in ${course.title}` : 'Enrol');

  if (isLoading) return <LoadingState label="Loading course…" />;
  if (error) {
    return (
      <div className="container">
        <ErrorState message={error.message} onRetry={error.status === 404 ? undefined : retry} />
      </div>
    );
  }
  // Already enrolled learners go straight to their dashboard, unless they just submitted.
  if (isEnrolled(course.id) && !isSubmitting) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(values) {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await submitEnrolment({ courseId: course.id, ...values });
      enrol(course.id, {
        studyMode: values.studyMode,
        weeklyHours: values.weeklyHours,
        goal: values.goal,
        startDate: values.startDate,
      });
      notify(`You're enrolled in ${course.title}.`);
      navigate('/dashboard');
    } catch (err) {
      setSubmitError(err.message);
      setIsSubmitting(false);
    }
  }

  return (
    <div className="container container--narrow">
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <ol>
          <li>
            <Link to="/courses">Courses</Link>
          </li>
          <li>
            <Link to={`/courses/${course.id}`}>{course.title}</Link>
          </li>
          <li aria-current="page">Enrol</li>
        </ol>
      </nav>
      <PageHeader
        eyebrow="Enrolment"
        title={course.title}
        intro="Tell us a little about how you plan to study. It takes under a minute."
      />
      <div className="card">
        <EnrolmentForm onSubmit={handleSubmit} isSubmitting={isSubmitting} submitError={submitError} />
      </div>
    </div>
  );
}
