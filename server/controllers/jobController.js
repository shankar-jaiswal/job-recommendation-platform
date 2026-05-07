const Job = require("../models/Job");

// Create a new job - only employer
const createJob = async (req, res) => {
  try {
    const {
      title,
      companyName,
      description,
      requiredSkills,
      education,
      experienceRequired,
      location,
      salary,
      jobType,
    } = req.body;

    if (
      !title ||
      !companyName ||
      !description ||
      !requiredSkills ||
      !education ||
      experienceRequired === undefined ||
      !location ||
      !salary
    ) {
      return res.status(400).json({
        message: "Please provide all required job fields",
      });
    }

    const job = await Job.create({
      employer: req.user._id,
      title,
      companyName,
      description,
      requiredSkills,
      education,
      experienceRequired,
      location,
      salary,
      jobType,
    });

    res.status(201).json({
      message: "Job created successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Public/job seekers view only approved jobs with search and filters
const getAllJobs = async (req, res) => {
  try {
    const { search, location, jobType, skill, minSalary, maxSalary } = req.query;

    let query = {
      status: "approved",
    };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { companyName: { $regex: search, $options: "i" } },
      ];
    }

    if (location) {
      query.location = { $regex: location, $options: "i" };
    }

    if (jobType) {
      query.jobType = jobType;
    }

    if (skill) {
      query.requiredSkills = { $regex: skill, $options: "i" };
    }

    if (minSalary || maxSalary) {
      query.salary = {};

      if (minSalary) {
        query.salary.$gte = Number(minSalary);
      }

      if (maxSalary) {
        query.salary.$lte = Number(maxSalary);
      }
    }

    const jobs = await Job.find(query)
      .populate("employer", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Approved jobs fetched successfully",
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Admin views all jobs including pending, approved, and rejected
const getAllJobsForAdmin = async (req, res) => {
  try {
    const jobs = await Job.find()
      .populate("employer", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All jobs fetched successfully for admin",
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// View single job by ID
const getSingleJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate(
      "employer",
      "name email"
    );

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.status(200).json({
      message: "Job fetched successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Employer views own jobs
const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ employer: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      message: "Employer jobs fetched successfully",
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Update job - only owner employer
const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    if (job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this job",
      });
    }

    const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      message: "Job updated successfully",
      job: updatedJob,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Delete job - only owner employer
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    if (job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this job",
      });
    }

    await Job.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Job deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Admin approve job
const approveJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    job.status = "approved";
    await job.save();

    res.status(200).json({
      message: "Job approved successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Admin reject job
const rejectJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    job.status = "rejected";
    await job.save();

    res.status(200).json({
      message: "Job rejected successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

module.exports = {
  createJob,
  getAllJobs,
  getAllJobsForAdmin,
  getSingleJob,
  getMyJobs,
  updateJob,
  deleteJob,
  approveJob,
  rejectJob,
};