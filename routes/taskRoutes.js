
const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require("../controllers/taskController");

// Create task
router.post("/", createTask);

// Get all tasks
router.get("/", getTasks);

// Get task by ID
router.get("/:id", getTaskById);

// Update task
router.patch("/:id", updateTask);

// Delete task
router.delete("/:id", deleteTask);

module.exports = router;
