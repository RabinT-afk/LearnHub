import { describe, expect, it } from 'vitest';
import { initialEnrolmentValues, todayIso, validateEnrolment } from '../features/enrolment/validateEnrolment';

const valid = {
  fullName: 'Alex Student',
  email: 'alex@example.com',
  studyMode: 'weekly',
  startDate: todayIso(),
  weeklyHours: '6',
  goal: '',
  agree: true,
};

describe('validateEnrolment', () => {
  it('accepts a complete, valid form', () => {
    expect(validateEnrolment(valid)).toEqual({});
  });

  it('flags every required field on an empty form', () => {
    const errors = validateEnrolment(initialEnrolmentValues);
    expect(Object.keys(errors).sort()).toEqual(['agree', 'email', 'fullName', 'startDate', 'studyMode', 'weeklyHours']);
  });

  it('rejects a malformed email', () => {
    expect(validateEnrolment({ ...valid, email: 'alex@' }).email).toBeDefined();
  });

  it('rejects a start date in the past', () => {
    expect(validateEnrolment({ ...valid, startDate: '2000-01-01' }).startDate).toMatch(/past/);
  });

  it.each(['0', '41', '2.5', 'abc'])('rejects %s weekly hours', (hours) => {
    expect(validateEnrolment({ ...valid, weeklyHours: hours }).weeklyHours).toBeDefined();
  });

  it('limits the goal length', () => {
    expect(validateEnrolment({ ...valid, goal: 'x'.repeat(301) }).goal).toBeDefined();
  });
});
