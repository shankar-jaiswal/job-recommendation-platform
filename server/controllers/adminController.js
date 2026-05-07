const User = require("../models/User");
const Job = require("../models/Job");
const Application = require("../models/Application");

// Admin dashboard statistics
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalJobSeekers = await User.countDocuments({ role: "jobseeker" });
    const totalEmployers = await User.countDocuments({ role: "employer" });
    const totalAdmins = await User.countDocuments({ role: "admin" });

    const totalJobs = await Job.countDocuments();
    const pendingJobs = await Job.countDocuments({ status: "pending" });
    const approvedJobs = await Job.countDocuments({ status: "approved" });
    const rejectedJobs = await Job.countDocuments({ status: "rejected" });

    const totalApplications = await Application.countDocuments();
    const pendingApplications = await Application.countDocuments({ status: "pending" });
    const shortlistedApplications = await Application.countDocuments({ status: "shortlisted" });
    const acceptedApplications = await Application.countDocuments({ status: "accepted" });
    const rejectedApplications = await Application.countDocuments({ status: "rejected" });

    res.status(200).json({
      message: "Admin dashboard stats fetched successfully",
      stats: {
        users: {
          totalUsers,
          totalJobSeekers,
          totalEmployers,
          totalAdmins,
        },
        jobs: {
          totalJobs,
          pendingJobs,
          approvedJobs,
          rejectedJobs,
        },
        applications: {
          totalApplications,
          pendingApplications,
          shortlistedApplications,
          acceptedApplications,
          rejectedApplications,
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};