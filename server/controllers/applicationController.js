const Application = require("../models/Application");
const Job = require("../models/Job");
const Notification = require("../models/Notification");

// Job seeker applies for a job
const applyForJob = async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;

    if (!jobId) {
      return res.status(400).json({
        message: "Job ID is required",
      });
    }

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    if (job.status !== "approved") {
      return res.status(400).json({
        message: "You can only apply for approved jobs",
      });
    }

    const application = await Application.create({
  job: jobId,
  jobSeeker: req.user._id,
  coverLetter,
});

 await Notification.create({
  user: job.employer,
  message: `${req.user.name} applied for your job: ${job.title}`,
  type: "application",
});

    res.status(201).json({
      message: "Application submitted successfully",
      application,
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "You already applied for this job",
      });
    }

    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Job seeker views own applications
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ jobSeeker: req.user._id })
      .populate("job", "title companyName location salary jobType status")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Applications fetched successfully",
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Employer views applicants for one job
const getApplicantsForJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    if (job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to view applicants for this job",
      });
    }

    const applications = await Application.find({ job: req.params.jobId })
      .populate("jobSeeker", "name email role")
      .populate("job", "title companyName")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Applicants fetched successfully",
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Employer updates application status
const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatus = ["pending", "shortlisted", "rejected", "accepted"];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        message: "Invalid application status",
      });
    }

    const application = await Application.findById(req.params.applicationId).populate("job");

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    if (application.job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this application",
      });
    }

    application.status = status;
    await application.save();

    await Notification.create({
  user: application.jobSeeker,
  message: `Your application status for ${application.job.title} has been updated to ${status}`,
  type: "status",
});

    res.status(200).json({
      message: "Application status updated successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
module.exports = {
  applyForJob,
  getMyApplications,
  getApplicantsForJob,
  updateApplicationStatus,
};