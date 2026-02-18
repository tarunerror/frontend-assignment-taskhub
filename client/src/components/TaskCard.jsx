function statusBadge(status) {
  if (status === "done") return "text-bg-success";
  if (status === "in_progress") return "text-bg-warning text-white";
  return "text-bg-secondary";
}

function priorityBadge(priority) {
  if (priority === "high") return "text-bg-danger";
  if (priority === "medium") return "text-bg-primary bg-opacity-75";
  return "text-bg-light border";
}

function formatStatusLabel(status) {
  return status.replaceAll("_", " ");
}

export default function TaskCard({ busy, onDelete, onEdit, task }) {
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "done";

  return (
    <article className="card task-card border-0 shadow-sm rounded-4 mb-3">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-start gap-3">
          <div className="flex-grow-1">
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className={`badge rounded-pill ${priorityBadge(task.priority)}`}>
                {task.priority}
              </span>
              {isOverdue && (
                <span className="badge rounded-pill text-bg-danger">
                  Overdue
                </span>
              )}
            </div>
            
            <h3 className="h5 fw-bold mb-2 text-dark">{task.title}</h3>
            <p className="text-muted mb-3 small" style={{ lineHeight: "1.6" }}>
              {task.description || <span className="fst-italic opacity-50">No description provided</span>}
            </p>
          </div>

          <span className={`badge rounded-pill ${statusBadge(task.status)}`}>
            {formatStatusLabel(task.status)}
          </span>
        </div>

        <hr className="opacity-10 my-3" />

        <div className="d-flex justify-content-between align-items-center">
          <small className={`fw-medium ${isOverdue ? "text-danger" : "text-muted"}`}>
            📅 {task.dueDate ? new Date(task.dueDate).toLocaleDateString(undefined, { dateStyle: 'medium' }) : "No due date"}
          </small>

          <div className="d-flex gap-2">
            <button 
              className="btn btn-sm btn-light text-primary fw-bold" 
              onClick={() => onEdit(task)} 
              type="button"
            >
              Edit
            </button>
            <button 
              className="btn btn-sm btn-light text-danger fw-bold" 
              disabled={busy} 
              onClick={() => onDelete(task)} 
              type="button"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
