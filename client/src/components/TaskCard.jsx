function statusBadge(status) {
  if (status === "done") return "text-bg-success";
  if (status === "in_progress") return "text-bg-warning";
  return "text-bg-secondary";
}

function priorityBadge(priority) {
  if (priority === "high") return "text-bg-danger";
  if (priority === "medium") return "text-bg-info";
  return "text-bg-light";
}

function formatStatusLabel(status) {
  return status.replaceAll("_", " ");
}

export default function TaskCard({ busy, onDelete, onEdit, task }) {
  return (
    <article className="card border-0 shadow-sm rounded-4">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-start gap-3">
          <div>
            <h3 className="h6 fw-bold mb-1">{task.title}</h3>
            <p className="text-muted mb-0">{task.description || "No description"}</p>
          </div>

          <div className="d-flex gap-2">
            <span className={`badge ${statusBadge(task.status)}`}>{formatStatusLabel(task.status)}</span>
            <span className={`badge ${priorityBadge(task.priority)}`}>{task.priority}</span>
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center mt-3">
          <small className="text-muted">
            {task.dueDate ? `Due: ${new Date(task.dueDate).toLocaleDateString()}` : "No due date"}
          </small>

          <div className="d-flex gap-2">
            <button className="btn btn-sm btn-outline-primary" onClick={() => onEdit(task)} type="button">
              Edit
            </button>
            <button className="btn btn-sm btn-outline-danger" disabled={busy} onClick={() => onDelete(task)} type="button">
              Delete
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
