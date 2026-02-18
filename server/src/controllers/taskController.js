const mongoose = require("mongoose");
const { z } = require("zod");
const Task = require("../models/Task");
const { toTaskResponse } = require("../utils/task");

const taskStatus = z.enum(["todo", "in_progress", "done"]);
const taskPriority = z.enum(["low", "medium", "high"]);

const createTaskSchema = z.object({
  description: z.string().trim().optional(),
  dueDate: z.coerce.date().optional(),
  priority: taskPriority.optional(),
  status: taskStatus.optional(),
  title: z.string().trim().min(1, "Title is required"),
});

const updateTaskSchema = z
  .object({
    description: z.string().trim().optional(),
    dueDate: z.coerce.date().optional(),
    priority: taskPriority.optional(),
    status: taskStatus.optional(),
    title: z.string().trim().min(1, "Title is required").optional(),
  })
  .refine(
    (value) =>
      value.title !== undefined ||
      value.description !== undefined ||
      value.status !== undefined ||
      value.priority !== undefined ||
      value.dueDate !== undefined,
    { message: "At least one field is required" }
  );

const listQuerySchema = z.object({
  priority: taskPriority.optional(),
  search: z.string().trim().optional(),
  status: taskStatus.optional(),
});

function parseObjectId(value) {
  if (!mongoose.Types.ObjectId.isValid(value)) {
    return null;
  }
  return new mongoose.Types.ObjectId(value);
}

async function createTask(req, res) {
  const parsed = createTaskSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: parsed.error.flatten().fieldErrors,
    });
  }

  const task = await Task.create({
    ...parsed.data,
    ownerId: req.user._id,
  });

  return res.status(201).json(toTaskResponse(task));
}

async function listTasks(req, res) {
  const parsed = listQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: parsed.error.flatten().fieldErrors,
    });
  }

  const { priority, search, status } = parsed.data;
  const filter = { ownerId: req.user._id };

  if (priority) {
    filter.priority = priority;
  }

  if (status) {
    filter.status = status;
  }

  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }

  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  return res.status(200).json({
    items: tasks.map(toTaskResponse),
    total: tasks.length,
  });
}

async function getTask(req, res) {
  const taskId = parseObjectId(req.params.taskId);
  if (!taskId) {
    return res.status(404).json({ message: "Task not found" });
  }

  const task = await Task.findOne({
    _id: taskId,
    ownerId: req.user._id,
  });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  return res.status(200).json(toTaskResponse(task));
}

async function updateTask(req, res) {
  const taskId = parseObjectId(req.params.taskId);
  if (!taskId) {
    return res.status(404).json({ message: "Task not found" });
  }

  const parsed = updateTaskSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      message: "Validation failed",
      errors: parsed.error.flatten().fieldErrors,
    });
  }

  const task = await Task.findOne({
    _id: taskId,
    ownerId: req.user._id,
  });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  Object.assign(task, parsed.data);
  await task.save();
  return res.status(200).json(toTaskResponse(task));
}

async function deleteTask(req, res) {
  const taskId = parseObjectId(req.params.taskId);
  if (!taskId) {
    return res.status(404).json({ message: "Task not found" });
  }

  const task = await Task.findOneAndDelete({
    _id: taskId,
    ownerId: req.user._id,
  });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  return res.status(200).json({ message: "Task deleted" });
}

module.exports = {
  createTask,
  deleteTask,
  getTask,
  listTasks,
  updateTask,
};
