
import { SORT_OPTIONS, DURATION_OPTIONS } from './useCourseFilters';

const LEVELS = ['all', 'Beginner', 'Intermediate', 'Advanced'];

export function CourseFilters({ filters, onChange, categories, onClear, isFiltered }) {
  return (
    <form
      className="filters"
      role="search"
      aria-label="Filter courses"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="filters__search">
        <label htmlFor="course-search" className="field__label">
          Search courses
        </label>
        <input
          id="course-search"
          type="search"
          className="input"
          placeholder="Course, topic or instructor"
          value={filters.q}
          aria-describedby="course-search-help"
          onChange={(e) => onChange('q', e.target.value)}
        />
        <small id="course-search-help">
          Enter a course name, topic or instructor to find matching courses.
        </small>
      </div>

      <div>
        <label htmlFor="course-category" className="field__label">
          Category
        </label>
        <select
          id="course-category"
          className="input"
          value={filters.category}
          onChange={(e) => onChange('category', e.target.value)}
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="course-duration" className="field__label">
          Course duration
        </label>
        <select
          id="course-duration"
          className="input"
          value={filters.duration}
          onChange={(e) => onChange('duration', e.target.value)}
        >
          {DURATION_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="course-sort" className="field__label">
          Sort by
        </label>
        <select
          id="course-sort"
          className="input"
          value={filters.sort}
          onChange={(e) => onChange('sort', e.target.value)}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <fieldset className="filters__levels">
        <legend className="field__label">Filter by level</legend>
        <div className="chip-group">
          {LEVELS.map((level) => (
            <button
              key={level}
              type="button"
              className="chip"
              aria-pressed={filters.level === level}
              onClick={() => onChange('level', level)}
            >
              {level === 'all' ? 'All levels' : level}
            </button>
          ))}
        </div>
      </fieldset>

      {isFiltered && (
        <button
          type="button"
          className="link-btn filters__clear"
          onClick={onClear}
        >
          Clear all filters
        </button>
      )}
    </form>
  );
}
