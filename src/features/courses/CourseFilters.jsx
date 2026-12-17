import { SORT_OPTIONS } from './useCourseFilters';

const LEVELS = ['all', 'Beginner', 'Intermediate', 'Advanced'];

export function CourseFilters({ filters, onChange, categories, onClear, isFiltered }) {
  return (
    <form className="filters" role="search" aria-label="Filter courses" onSubmit={(e) => e.preventDefault()}>
      <div className="filters__search">
        <label htmlFor="course-search" className="field__label">
          Search
        </label>
        <input
          id="course-search"
          type="search"
          className="input"
          placeholder="Course, topic or instructor"
          value={filters.q}
          onChange={(e) => onChange('q', e.target.value)}
        />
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
        <label htmlFor="course-sort" className="field__label">
          Sort by
        </label>
        <select
          id="course-sort"
          className="input"
          value={filters.sort}
          onChange={(e) => onChange('sort', e.target.value)}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <fieldset className="filters__levels">
        <legend className="field__label">Level</legend>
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
        <button type="button" className="link-btn filters__clear" onClick={onClear}>
          Clear filters
        </button>
      )}
    </form>
  );
}
