/** Pure helpers for working with course and lesson data. Easy to unit test. */

export function getLessons(course) {
  return course.modules.flatMap((m) => m.lessons);
}

export function getProgress(course, completedLessonIds = []) {
  const lessons = getLessons(course);
  const done = lessons.filter((l) => completedLessonIds.includes(l.id));
  const remainingMinutes = lessons
    .filter((l) => !completedLessonIds.includes(l.id))
    .reduce((sum, l) => sum + l.minutes, 0);
  const percent = lessons.length ? Math.round((done.length / lessons.length) * 100) : 0;
  return { total: lessons.length, completed: done.length, percent, remainingMinutes };
}

export function formatMinutes(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function pluralise(count, word) {
  return `${count} ${word}${count === 1 ? '' : 's'}`;
}
