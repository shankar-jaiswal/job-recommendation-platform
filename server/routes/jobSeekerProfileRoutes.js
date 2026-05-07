const express = require("express");

const {
  createOrUpdateProfile,
  getMyProfile,
} = require("../controllers/jobSeekerProfileController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// Job seeker can create or update profile
router.post("/", protect, authorizeRoles("jobseeker"), createOrUpdateProfile);

// Job seeker can view own profile
router.get("/me", protect, authorizeRoles("jobseeker"), getMyProfile);

module.exports = router;