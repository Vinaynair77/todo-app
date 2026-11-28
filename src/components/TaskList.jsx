import TaskItem from './TaskItem'

function TaskList({ tasks, isFiltered, onClearFilters, onComplete, onDelete, onShare }) {
  if (tasks.length === 0) {
    return isFiltered ? (
      <div className="empty">
        <p>No open tasks match your filters.</p>
        <button type="button" className="btn-link" onClick={onClearFilters}>
          Clear filters
        </button>
      </div>
    ) : (
      <p className="empty">No open tasks. Add one above to get started.</p>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onComplete={onComplete}
          onDelete={onDelete}
          onShare={onShare}
        />
      ))}
    </ul>
  )
}

export default TaskList
