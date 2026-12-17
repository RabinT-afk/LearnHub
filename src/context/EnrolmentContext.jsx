import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { enrolmentReducer } from './enrolmentReducer';

/**
 * Shared state: which courses the learner is enrolled in and which lessons
 * they have completed. Uses useReducer so every state change is an explicit,
 * named action, and persists to localStorage so progress survives a refresh.
 *
 * Shape: { [courseId]: { enrolledAt, studyMode, weeklyHours, goal, completedLessons: string[] } }
 */

const STORAGE_KEY = 'learnhub:enrolments';
const EnrolmentContext = createContext(null);

function loadInitialState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
  } catch {
    return {};
  }
}

export function EnrolmentProvider({ children }) {
  const [enrolments, dispatch] = useReducer(enrolmentReducer, undefined, loadInitialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(enrolments));
  }, [enrolments]);

  const enrol = useCallback((courseId, details) => dispatch({ type: 'ENROL', courseId, details }), []);
  const unenrol = useCallback((courseId) => dispatch({ type: 'UNENROL', courseId }), []);
  const toggleLesson = useCallback((courseId, lessonId) => dispatch({ type: 'TOGGLE_LESSON', courseId, lessonId }), []);
  const isEnrolled = useCallback((courseId) => Boolean(enrolments[courseId]), [enrolments]);

  // Memoised so consumers only re-render when enrolments actually change.
  const value = useMemo(
    () => ({ enrolments, enrol, unenrol, toggleLesson, isEnrolled }),
    [enrolments, enrol, unenrol, toggleLesson, isEnrolled],
  );

  return <EnrolmentContext.Provider value={value}>{children}</EnrolmentContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useEnrolments() {
  const ctx = useContext(EnrolmentContext);
  if (!ctx) throw new Error('useEnrolments must be used inside <EnrolmentProvider>');
  return ctx;
}
