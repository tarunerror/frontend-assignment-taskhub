import { useCallback, useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import { useAuth } from "../context/AuthContext";
import api from "../lib/api";
import { buildTaskQuery } from "../lib/taskQuery";

const initialFilters = {
  priority: "all",
  search: "",
  status: "all",
};

export default function Dashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState(initialFilters);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadTasks = useCallback(async () => {
    try {
      setError("");
      setLoading(true);
      const query = buildTaskQuery(filters);
      const endpoint = query ? `/tasks?${query}` : "/tasks";
      const response = await api.get(endpoint);
      setTasks(response.data.items || []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadTasks();
    }, 250);

    return () => clearTimeout(timer);
  }, [loadTasks]);

  const stats = useMemo(() => {
    const done = tasks.filter((task) => task.status === "done").length;
    const todo = tasks.filter((task) => task.status === "todo").length;
    return {
      done,
      todo,
      total: tasks.length,
    };
  }, [tasks]);

  const handleCreate = async (payload) => {
    setIsSaving(true);
    try {
      await api.post("/tasks", payload);
      await loadTasks();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || "Failed to create task.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleUpdate = async (payload) => {
    if (!editingTask) {
      return;
    }

    setIsSaving(true);
    try {
      await api.patch(`/tasks/${editingTask.id}`, payload);
      setEditingTask(null);
      await loadTasks();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || "Failed to update task.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (task) => {
    const confirmed = window.confirm(`Delete "${task.title}"?`);
    if (!confirmed) {
      return;
    }

    setIsSaving(true);
    try {
      await api.delete(`/tasks/${task.id}`);
      if (editingTask?.id === task.id) {
        setEditingTask(null);
      }
      await loadTasks();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || "Failed to delete task.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="app-shell container py-4 animate-fade-in">
      <Navbar />

      <section className="card border-0 shadow-sm rounded-4 mb-4 bg-primary text-white overflow-hidden position-relative">
        <div className="card-body p-4 p-md-5 position-relative z-1">
          <p className="eyebrow text-white opacity-75">Overview</p>
          <h1 className="h2 fw-bold mb-4">Good day, {user?.name || "there"}!</h1>
          
          <div className="row g-3">
            <div className="col-md-4">
              <div className="stat-card rounded-4 p-3 bg-white text-dark shadow-sm">
                <p className="small text-muted mb-1 text-uppercase fw-bold ls-1">Total Tasks</p>
                <div className="d-flex align-items-center gap-2">
                  <span className="h3 fw-bold mb-0">{stats.total}</span>
                  <span className="badge bg-light text-dark rounded-pill">📚 All time</span>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="stat-card rounded-4 p-3 bg-white text-dark shadow-sm">
                <p className="small text-muted mb-1 text-uppercase fw-bold ls-1">Pending</p>
                <div className="d-flex align-items-center gap-2">
                  <span className="h3 fw-bold mb-0 text-warning">{stats.todo}</span>
                  <span className="badge bg-warning bg-opacity-10 text-warning rounded-pill">⏳ To Do</span>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="stat-card rounded-4 p-3 bg-white text-dark shadow-sm">
                <p className="small text-muted mb-1 text-uppercase fw-bold ls-1">Completed</p>
                <div className="d-flex align-items-center gap-2">
                  <span className="h3 fw-bold mb-0 text-success">{stats.done}</span>
                  <span className="badge bg-success bg-opacity-10 text-success rounded-pill">✅ Good job</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="position-absolute top-0 end-0 h-100 w-50 bg-white opacity-10 rounded-start-pill" style={{ transform: "skewX(-20deg) translateX(20%)" }}></div>
      </section>

      {error ? <p className="alert alert-danger py-2 shadow-sm rounded-3 border-0 icon-link"><span className="me-2">⚠️</span> {error}</p> : null}

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="sticky-top" style={{ top: "6rem", zIndex: 90 }}>
            <TaskForm
              initialTask={editingTask}
              isSaving={isSaving}
              onCancel={() => setEditingTask(null)}
              onSubmit={editingTask ? handleUpdate : handleCreate}
              title={editingTask ? "Edit Task" : "New Task"}
            />

            <section className="card border-0 shadow-sm rounded-4 mt-4 bg-white">
              <div className="card-body p-4">
                <h2 className="h6 fw-bold mb-3 d-flex align-items-center gap-2">
                  <span>🔍</span> Filter & Search
                </h2>
                <div className="d-grid gap-3">
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0">🔎</span>
                    <input
                      className="form-control border-start-0 ps-0 bg-light"
                      onChange={(event) =>
                        setFilters((prev) => ({
                          ...prev,
                          search: event.target.value,
                        }))
                      }
                      placeholder="Search tasks..."
                      value={filters.search}
                    />
                  </div>
                  
                  <div className="d-grid gap-2">
                    <label className="small text-muted fw-bold text-uppercase">Status</label>
                    <select
                      className="form-select form-select-sm bg-light border-0"
                      onChange={(event) =>
                        setFilters((prev) => ({
                          ...prev,
                          status: event.target.value,
                        }))
                      }
                      value={filters.status}
                    >
                      <option value="all">Check All</option>
                      <option value="todo">To Do</option>
                      <option value="in_progress">In Progress</option>
                      <option value="done">Done</option>
                    </select>
                  </div>

                  <div className="d-grid gap-2">
                    <label className="small text-muted fw-bold text-uppercase">Priority</label>
                    <select
                      className="form-select form-select-sm bg-light border-0"
                      onChange={(event) =>
                        setFilters((prev) => ({
                          ...prev,
                          priority: event.target.value,
                        }))
                      }
                      value={filters.priority}
                    >
                      <option value="all">Any Priority</option>
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="col-lg-8">
          <section className="d-grid gap-3">
            {loading ? (
              <div className="text-center py-5 text-muted animate-fade-in">
                <div className="spinner-border text-primary mb-3" role="status"></div>
                <p>Loading your tasks...</p>
              </div>
            ) : null}
            
            {!loading && tasks.length === 0 ? (
              <div className="text-center py-5 card border-0 shadow-sm rounded-4 animate-fade-in">
                <div className="card-body">
                  <div className="display-1 mb-3">📝</div>
                  <h3 className="h5 fw-bold">No tasks found</h3>
                  <p className="text-muted">Create a new task to get started!</p>
                </div>
              </div>
            ) : null}
            
            <div className="task-list">
              {tasks.map((task, index) => (
                <div key={task.id} style={{ animationDelay: `${index * 50}ms` }} className="animate-fade-in">
                  <TaskCard
                    busy={isSaving}
                    onDelete={handleDelete}
                    onEdit={setEditingTask}
                    task={task}
                  />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
