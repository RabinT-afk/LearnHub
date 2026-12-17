import { describe, expect, it } from 'vitest';
import { formatMinutes, getProgress, pluralise } from '../utils/progress';

const course = {
  modules: [
    {
      lessons: [
        { id: 'a', minutes: 30 },
        { id: 'b', minutes: 30 },
      ],
    },
    {
      lessons: [
        { id: 'c', minutes: 60 },
        { id: 'd', minutes: 20 },
      ],
    },
  ],
};

describe('progress utils', () => {
  it('calculates percent and remaining time', () => {
    expect(getProgress(course, ['a', 'c'])).toEqual({ total: 4, completed: 2, percent: 50, remainingMinutes: 50 });
  });
  it('handles no progress', () => {
    expect(getProgress(course).percent).toBe(0);
  });
  it('formats minutes', () => {
    expect(formatMinutes(45)).toBe('45 min');
    expect(formatMinutes(120)).toBe('2 h');
    expect(formatMinutes(103)).toBe('1 h 43 min');
  });
  it('pluralises', () => {
    expect(pluralise(1, 'course')).toBe('1 course');
    expect(pluralise(3, 'course')).toBe('3 courses');
  });
});
