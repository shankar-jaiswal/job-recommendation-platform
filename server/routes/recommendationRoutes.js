const express = require("express");
const { getRecommendedJobs } = require("../controllers/recommendationController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// Only job seeker can get recommended jobs
router.get("/", protect, authorizeRoles("jobseeker"), getRecommendedJobs);

module.exports = router;