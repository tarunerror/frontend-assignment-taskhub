const express = require("express");
const authMiddleware = require("../middleware/auth");
const {
  createTask,
  deleteTask,
  getTask,
  listTasks,
  updateTask,
} = require("../controllers/taskController");

const router = express.Router();

router.use(authMiddleware);

router.get("/", listTasks);
router.post("/", createTask);
router.get("/:taskId", getTask);
router.patch("/:taskId", updateTask);
router.delete("/:taskId", deleteTask);

module.exports = router;
