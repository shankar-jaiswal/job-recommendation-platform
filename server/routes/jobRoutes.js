const express = require("express");

const {
  createJob,
  getAllJobs,
  getAllJobsForAdmin,
  getSingleJob,
  getMyJobs,
  updateJob,
  deleteJob,
  approveJob,
  rejectJob,
} = require("../controllers/jobController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// Public/job seekers view only approved jobs
router.get("/", getAllJobs);

// Admin views all jobs: pending, approved, rejected
router.get("/admin/all", protect, authorizeRoles("admin"), getAllJobsForAdmin);

// Employer views own jobs
router.get("/my-jobs", protect, authorizeRoles("employer"), getMyJobs);

// View single job by ID
router.get("/:id", getSingleJob);

// Only employer can create job
router.post("/", protect, authorizeRoles("employer"), createJob);

// Only owner employer can update job
router.put("/:id", protect, authorizeRoles("employer"), updateJob);

// Only owner employer can delete job
router.delete("/:id", protect, authorizeRoles("employer"), deleteJob);

// Only admin can approve job
router.put("/:id/approve", protect, authorizeRoles("admin"), approveJob);

// Only admin can reject job
router.put("/:id/reject", protect, authorizeRoles("admin"), rejectJob);

module.exports = router;