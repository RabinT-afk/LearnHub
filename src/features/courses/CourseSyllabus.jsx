import { formatMinutes } from '../../utils/progress';

/** Expandable list of modules and lessons, using native <details> for keyboard support. */
export function CourseSyllabus({ modules }) {
  return (
    <div className="syllabus">
      {modules.map((module, index) => {
        const minutes = module.lessons.reduce((sum, l) => sum + l.minutes, 0);
        return (
          <details key={module.id} className="syllabus__module" open={index === 0}>
            <summary>
              <span>
                Module {index + 1}: {module.title}
              </span>
              <span className="syllabus__meta">
                {module.lessons.length} lessons · {formatMinutes(minutes)}
              </span>
            </summary>
            <ol className="syllabus__lessons">
              {module.lessons.map((lesson) => (
                <li key={lesson.id}>
                  <span>{lesson.title}</span>
                  <span className="syllabus__meta">{formatMinutes(lesson.minutes)}</span>
                </li>
              ))}
            </ol>
          </details>
        );
      })}
    </div>
  );
}
