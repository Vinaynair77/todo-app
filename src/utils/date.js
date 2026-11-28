const MS_PER_DAY = 24 * 60 * 60 * 1000

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

/**
 * Calendar-day offset from today to a task's local due date. A negative value
 * means the due date has passed; rounding keeps daylight-saving shifts intact.
 */
export function dueDayOffset(dueDate) {
  if (!dueDate) return null
  const due = new Date(`${dueDate}T00:00`)
  if (Number.isNaN(due.getTime())) return null
  return Math.round((startOfDay(due) - startOfDay(new Date())) / MS_PER_DAY)
}

/** Reminder state for a due date, including completed tasks used by History filters. */
export function dueStatus(dueDate) {
  const offset = dueDayOffset(dueDate)
  if (offset === null) return null
  if (offset < 0) return 'overdue'
  if (offset === 0) return 'today'
  if (offset === 1) return 'tomorrow'
  return null
}

/** Reminder state for open tasks only; completed rows never show a reminder. */
export function getDueReminder(task) {
  if (!task?.dueDate || task.completed) return null
  return dueStatus(task.dueDate)
}

/**
 * A task is overdue when its (uncompleted) due date has fully passed.
 */
export function isOverdue(task) {
  if (!task.dueDate || task.completed) return false
  const endOfDueDay = new Date(`${task.dueDate}T23:59:59.999`)
  return endOfDueDay < new Date()
}

export function formatDueDate(dueDate) {
  return new Date(`${dueDate}T00:00`).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatCompletedAt(timestamp) {
  return new Date(timestamp).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}
