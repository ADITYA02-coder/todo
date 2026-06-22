const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");
const {
  getAdminStats,
  getUsersWithTasks,
} = require("../controllers/adminController");

router.get("/stats", protect, adminOnly, getAdminStats);
router.get("/users", protect, adminOnly, getUsersWithTasks);

module.exports = router;
