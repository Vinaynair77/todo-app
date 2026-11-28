import { hasActiveFilters } from '../utils/filters'

function TaskFilters({ filters, owners, onChange, onClear }) {
  return (
    <section className="filters" aria-label="Search and filter tasks">
      <div className="filters-row">
        <div className="field">
          <label className="field-label" htmlFor="filter-search">
            Search
          </label>
          <input
            id="filter-search"
            type="search"
            value={filters.query}
            placeholder="Title, person, or team…"
            onChange={(event) => onChange('query', event.target.value)}
          />
        </div>
        <div className="field">
          <label className="field-label" htmlFor="filter-type">
            Type
          </label>
          <select
            id="filter-type"
            value={filters.type}
            onChange={(event) => onChange('type', event.target.value)}
          >
            <option value="all">All types</option>
            <option value="personal">Personal</option>
            <option value="team">Team</option>
          </select>
        </div>
        <div className="field">
          <label className="field-label" htmlFor="filter-owner">
            Owner
          </label>
          <select
            id="filter-owner"
            value={filters.owner}
            onChange={(event) => onChange('owner', event.target.value)}
          >
            <option value="all">All owners</option>
            {owners.map((owner) => (
              <option key={owner} value={owner}>
                {owner}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label className="field-label" htmlFor="filter-due">
            Due status
          </label>
          <select
            id="filter-due"
            value={filters.due}
            onChange={(event) => onChange('due', event.target.value)}
          >
            <option value="all">Any due date</option>
            <option value="overdue">Overdue</option>
            <option value="today">Due today</option>
            <option value="tomorrow">Due tomorrow</option>
            <option value="soon">Next 7 days</option>
            <option value="dated">Has a due date</option>
            <option value="none">No due date</option>
          </select>
        </div>
      </div>
      {hasActiveFilters(filters) && (
        <div className="filters-status">
          <span>Open tasks and History both show matching tasks only.</span>
          <button type="button" className="btn-link" onClick={onClear}>
            Clear filters
          </button>
        </div>
      )}
    </section>
  )
}

export default TaskFilters
