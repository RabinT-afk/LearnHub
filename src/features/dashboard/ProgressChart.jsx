/**
 * Progress visualisation with no charting library:
 *  - an SVG ring showing overall lesson completion
 *  - one bar per course, built in HTML/CSS so labels wrap and scale with text size
 * The bars are hidden from screen readers and a visually hidden table provides
 * the same data in an accessible form.
 */

const RADIUS = 52;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function CompletionRing({ percent }) {
  const offset = CIRCUMFERENCE * (1 - percent / 100);
  return (
    <figure className="ring">
      <svg viewBox="0 0 128 128" width="128" height="128" role="img" aria-label={`Overall completion ${percent}%`}>
        <circle cx="64" cy="64" r={RADIUS} className="ring__track" />
        <circle
          cx="64"
          cy="64"
          r={RADIUS}
          className="ring__value"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          transform="rotate(-90 64 64)"
        />
        <text x="64" y="64" className="ring__text" textAnchor="middle" dominantBaseline="central">
          {percent}%
        </text>
      </svg>
      <figcaption>Overall completion</figcaption>
    </figure>
  );
}

export function ProgressChart({ items }) {
  return (
    <figure className="chart">
      <figcaption className="chart__caption">Completion by course</figcaption>
      <ul className="chart__rows" aria-hidden="true">
        {items.map((item) => (
          <li key={item.id} className="chart__row">
            <div className="chart__row-head">
              <span className="chart__label">{item.title}</span>
              <span className="chart__value">{item.percent}%</span>
            </div>
            <div className="chart__track">
              <div className="chart__bar" style={{ width: `${item.percent}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <table className="visually-hidden">
        <caption>Completion by course</caption>
        <thead>
          <tr>
            <th scope="col">Course</th>
            <th scope="col">Completed</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <th scope="row">{item.title}</th>
              <td>{item.percent}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
