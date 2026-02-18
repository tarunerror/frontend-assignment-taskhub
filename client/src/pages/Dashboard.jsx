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
    <main className="app-shell container py-4">
      <Navbar />

      <section className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4 p-md-5">
          <p className="eyebrow">Dashboard</p>
          <h1 className="h3 fw-bold mb-3">Hello, {user?.name || "there"}</h1>
          <div className="row g-3">
            <div className="col-md-4">
              <div className="stat-card rounded-4 p-3">
                <p className="small text-muted mb-1">Total Tasks</p>
                <p className="h4 fw-bold mb-0">{stats.total}</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="stat-card rounded-4 p-3">
                <p className="small text-muted mb-1">Todo</p>
                <p className="h4 fw-bold mb-0">{stats.todo}</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="stat-card rounded-4 p-3">
                <p className="small text-muted mb-1">Done</p>
                <p className="h4 fw-bold mb-0">{stats.done}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {error ? <p className="alert alert-danger py-2">{error}</p> : null}

      <div className="row g-4">
        <div className="col-lg-5">
          <TaskForm
            initialTask={editingTask}
            isSaving={isSaving}
            onCancel={() => setEditingTask(null)}
            onSubmit={editingTask ? handleUpdate : handleCreate}
            title={editingTask ? "Edit task" : "Create new task"}
          />

          <section className="card border-0 shadow-sm rounded-4 mt-4">
            <div className="card-body p-4">
              <h2 className="h6 fw-bold mb-3">Search and filter</h2>
              <div className="d-grid gap-3">
                <input
                  className="form-control"
                  onChange={(event) =>
                    setFilters((prev) => ({
                      ...prev,
                      search: event.target.value,
                    }))
                  }
                  placeholder="Search by title/description"
                  value={filters.search}
                />
                <div className="row g-3">
                  <div className="col-6">
                    <select
                      className="form-select"
                      onChange={(event) =>
                        setFilters((prev) => ({
                          ...prev,
                          status: event.target.value,
                        }))
                      }
                      value={filters.status}
                    >
                      <option value="all">All Statuses</option>
                      <option value="todo">Todo</option>
                      <option value="in_progress">In Progress</option>
                      <option value="done">Done</option>
                    </select>
                  </div>
                  <div className="col-6">
                    <select
                      className="form-select"
                      onChange={(event) =>
                        setFilters((prev) => ({
                          ...prev,
                          priority: event.target.value,
                        }))
                      }
                      value={filters.priority}
                    >
                      <option value="all">All Priorities</option>
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="col-lg-7">
          <section className="d-grid gap-3">
            {loading ? <p className="text-muted">Loading tasks...</p> : null}
            {!loading && tasks.length === 0 ? (
              <p className="text-muted">
                No tasks yet. Create one from the form.
              </p>
            ) : null}
            {tasks.map((task) => (
              <TaskCard
                busy={isSaving}
                key={task.id}
                onDelete={handleDelete}
                onEdit={setEditingTask}
                task={task}
              />
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}
