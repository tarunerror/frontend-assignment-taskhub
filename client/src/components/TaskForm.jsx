import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const taskSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  description: z.string().trim().optional(),
  dueDate: z.string().optional(),
  priority: z.enum(["low", "medium", "high"]),
  status: z.enum(["todo", "in_progress", "done"]),
});

function mapTaskToFormValues(task) {
  if (!task) {
    return {
      description: "",
      dueDate: "",
      priority: "medium",
      status: "todo",
      title: "",
    };
  }

  const dueDate = task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : "";
  return {
    description: task.description || "",
    dueDate,
    priority: task.priority || "medium",
    status: task.status || "todo",
    title: task.title || "",
  };
}

export default function TaskForm({ initialTask, isSaving, onCancel, onSubmit, title }) {
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: mapTaskToFormValues(initialTask),
  });

  useEffect(() => {
    reset(mapTaskToFormValues(initialTask));
  }, [initialTask, reset]);

  const submitHandler = async (values) => {
    const payload = {
      ...values,
      dueDate: values.dueDate || undefined,
    };
    await onSubmit(payload);
    if (!initialTask) {
      reset(mapTaskToFormValues(null));
    }
  };

  return (
    <section className="card border-0 shadow-sm rounded-4">
      <div className="card-body p-4">
        <h2 className="h5 fw-bold mb-3">{title}</h2>

        <form className="d-grid gap-3" onSubmit={handleSubmit(submitHandler)}>
          <div>
            <label className="form-label">Title</label>
            <input className="form-control" placeholder="Task title" type="text" {...register("title")} />
            {errors.title && <p className="text-danger small mt-1 mb-0">{errors.title.message}</p>}
          </div>

          <div>
            <label className="form-label">Description</label>
            <textarea className="form-control" placeholder="Optional task details" rows={3} {...register("description")} />
          </div>

          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Status</label>
              <select className="form-select" {...register("status")}>
                <option value="todo">Todo</option>
                <option value="in_progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label">Priority</label>
              <select className="form-select" {...register("priority")}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label">Due Date</label>
              <input className="form-control" type="date" {...register("dueDate")} />
            </div>
          </div>

          <div className="d-flex gap-2">
            <button className="btn btn-primary" disabled={isSaving} type="submit">
              {isSaving ? "Saving..." : initialTask ? "Update task" : "Create task"}
            </button>
            {initialTask ? (
              <button className="btn btn-outline-secondary" onClick={onCancel} type="button">
                Cancel
              </button>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
