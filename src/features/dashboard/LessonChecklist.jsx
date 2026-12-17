import { formatMinutes } from '../../utils/progress';

export function LessonChecklist({ course, completedLessons, onToggle }) {
  return (
    <div className="checklist">
      {course.modules.map((module) => (
        <fieldset key={module.id} className="checklist__module">
          <legend>{module.title}</legend>
          <ul>
            {module.lessons.map((lesson) => {
              const done = completedLessons.includes(lesson.id);
              return (
                <li key={lesson.id}>
                  <label className={`checkbox ${done ? 'checkbox--done' : ''}`}>
                    <input type="checkbox" checked={done} onChange={() => onToggle(lesson.id)} />
                    <span>{lesson.title}</span>
                    <span className="checklist__time">{formatMinutes(lesson.minutes)}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      ))}
    </div>
  );
}
