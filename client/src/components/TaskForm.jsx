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
    <section className="card border-0 shadow-lg rounded-4 overflow-hidden">
      <div className="card-header bg-white border-bottom-0 pt-4 px-4 pb-0">
         <h2 className="h5 fw-bold mb-0 d-flex align-items-center gap-2">
           <span className="text-primary">{initialTask ? "✏️" : "✨"}</span> 
           {title}
         </h2>
      </div>
      <div className="card-body p-4">
        <form className="d-grid gap-3" onSubmit={handleSubmit(submitHandler)}>
          <div>
            <label className="form-label small text-muted text-uppercase fw-bold">Title</label>
            <input 
              className={`form-control ${errors.title ? "is-invalid" : ""}`} 
              placeholder="e.g. Redesign homepage" 
              type="text" 
              {...register("title")} 
            />
            {errors.title && <div className="invalid-feedback">{errors.title.message}</div>}
          </div>

          <div>
            <label className="form-label small text-muted text-uppercase fw-bold">Description</label>
            <textarea 
              className="form-control" 
              placeholder="Add details..." 
              rows={3} 
              {...register("description")} 
            />
          </div>

          <div className="row g-2">
            <div className="col-12">
              <label className="form-label small text-muted text-uppercase fw-bold">Parameters</label>
            </div>
            <div className="col-md-4">
              <select className="form-select bg-light border-0" title="Status" {...register("status")}>
                <option value="todo">Todo</option>
                <option value="in_progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div className="col-md-4">
              <select className="form-select bg-light border-0" title="Priority" {...register("priority")}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="col-md-4">
              <input className="form-control bg-light border-0" type="date" title="Due Date" {...register("dueDate")} />
            </div>
          </div>

          <div className="d-flex gap-2 mt-2">
            <button className="btn btn-primary flex-grow-1 fw-bold" disabled={isSaving} type="submit">
              {isSaving ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Saving...
                </>
              ) : initialTask ? "Update Task" : "Create Task"}
            </button>
            {initialTask ? (
              <button className="btn btn-light text-muted fw-bold" onClick={onCancel} type="button">
                Cancel
              </button>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
