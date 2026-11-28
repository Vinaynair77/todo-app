import { dueStatus } from './date'

const SOON_DAYS = 7

export const DEFAULT_FILTERS = {
  query: '',
  type: 'all',
  owner: 'all',
  due: 'all',
}

export function hasActiveFilters(filters) {
  return (
    Boolean(filters.query.trim()) ||
    filters.type !== 'all' ||
    filters.owner !== 'all' ||
    filters.due !== 'all'
  )
}

function endOfDueDay(dueDate) {
  return new Date(`${dueDate}T23:59:59.999`)
}

function matchesQuery(task, term) {
  const values = [task.title, task.owner, task.team?.name, ...(task.members ?? [])]
  return values.some(
    (value) => typeof value === 'string' && value.toLowerCase().includes(term),
  )
}

function matchesDue(task, due) {
  if (due === 'all') return true
  if (due === 'none') return !task.dueDate
  if (!task.dueDate) return false
  if (due === 'dated') return true

  const end = endOfDueDay(task.dueDate)
  const now = new Date()
  if (due === 'overdue') return dueStatus(task.dueDate) === 'overdue'
  if (due === 'today') return dueStatus(task.dueDate) === 'today'
  if (due === 'tomorrow') return dueStatus(task.dueDate) === 'tomorrow'
  if (due === 'soon') {
    const soon = new Date(now.getTime() + SOON_DAYS * 24 * 60 * 60 * 1000)
    return end >= now && end <= soon
  }
  return true
}

/** Apply the shared search/filter controls to either open tasks or history. */
export function filterTasks(tasks, filters = DEFAULT_FILTERS) {
  const term = filters.query.trim().toLowerCase()

  return tasks.filter((task) => {
    if (filters.type !== 'all' && task.type !== filters.type) return false
    if (filters.owner !== 'all' && task.owner !== filters.owner) return false
    if (!matchesDue(task, filters.due)) return false
    if (term && !matchesQuery(task, term)) return false
    return true
  })
}
