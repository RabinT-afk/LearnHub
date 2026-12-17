import { describe, expect, it } from 'vitest';
import { enrolmentReducer } from '../context/enrolmentReducer';

describe('enrolmentReducer', () => {
  it('enrols in a course with no completed lessons', () => {
    const state = enrolmentReducer({}, { type: 'ENROL', courseId: 'c1', details: { studyMode: 'weekly' } });
    expect(state.c1.studyMode).toBe('weekly');
    expect(state.c1.completedLessons).toEqual([]);
    expect(state.c1.enrolledAt).toBeTypeOf('string');
  });

  it('toggles a lesson on and off', () => {
    let state = { c1: { completedLessons: [] } };
    state = enrolmentReducer(state, { type: 'TOGGLE_LESSON', courseId: 'c1', lessonId: 'l1' });
    expect(state.c1.completedLessons).toEqual(['l1']);
    state = enrolmentReducer(state, { type: 'TOGGLE_LESSON', courseId: 'c1', lessonId: 'l1' });
    expect(state.c1.completedLessons).toEqual([]);
  });

  it('ignores lesson toggles for courses the learner is not enrolled in', () => {
    const state = {};
    expect(enrolmentReducer(state, { type: 'TOGGLE_LESSON', courseId: 'x', lessonId: 'l1' })).toBe(state);
  });

  it('unenrols without mutating the previous state', () => {
    const prev = { c1: { completedLessons: [] }, c2: { completedLessons: [] } };
    const next = enrolmentReducer(prev, { type: 'UNENROL', courseId: 'c1' });
    expect(Object.keys(next)).toEqual(['c2']);
    expect(prev.c1).toBeDefined();
  });

  it('throws on unknown actions', () => {
    expect(() => enrolmentReducer({}, { type: 'NOPE' })).toThrow();
  });
});
