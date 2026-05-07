const express = require("express");
const { getDashboardStats } = require("../controllers/adminController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// Only admin can view dashboard stats
router.get("/stats", protect, authorizeRoles("admin"), getDashboardStats);

module.exports = router;