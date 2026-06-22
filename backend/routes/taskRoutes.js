const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const adminOnly = require("../middleware/adminMiddleware");

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  deleteAllTasks,
} = require("../controllers/taskController");

router.post("/", protect, createTask);

router.get("/", protect, getTasks);

router.put("/:id", protect, updateTask);

router.delete("/:id", protect, deleteTask);

/* ADMIN ONLY ROUTE */
router.delete(
  "/admin/delete-all",
  protect,
  adminOnly,
  deleteAllTasks
);

module.exports = router;