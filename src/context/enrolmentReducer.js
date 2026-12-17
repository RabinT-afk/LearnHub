/**
 * Pure reducer for enrolment state. Kept in its own file so it can be unit
 * tested without rendering anything.
 */
export function enrolmentReducer(state, action) {
  switch (action.type) {
    case 'ENROL': {
      const { courseId, details } = action;
      return {
        ...state,
        [courseId]: { ...details, enrolledAt: new Date().toISOString(), completedLessons: [] },
      };
    }
    case 'UNENROL': {
      const next = { ...state };
      delete next[action.courseId];
      return next;
    }
    case 'TOGGLE_LESSON': {
      const enrolment = state[action.courseId];
      if (!enrolment) return state;
      const done = enrolment.completedLessons.includes(action.lessonId);
      return {
        ...state,
        [action.courseId]: {
          ...enrolment,
          completedLessons: done
            ? enrolment.completedLessons.filter((id) => id !== action.lessonId)
            : [...enrolment.completedLessons, action.lessonId],
        },
      };
    }
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}
