const express = require("express");

const {
  applyForJob,
  getMyApplications,
  getApplicantsForJob,
  updateApplicationStatus,
} = require("../controllers/applicationController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// Job seeker views own applications
router.get("/my-applications", protect, authorizeRoles("jobseeker"), getMyApplications);

// Employer views applicants for a specific job
router.get("/job/:jobId", protect, authorizeRoles("employer"), getApplicantsForJob);

// Employer updates application status
router.put(
  "/:applicationId/status",
  protect,
  authorizeRoles("employer"),
  updateApplicationStatus
);

// Only job seeker can apply for a job
router.post("/", protect, authorizeRoles("jobseeker"), applyForJob);

module.exports = router;