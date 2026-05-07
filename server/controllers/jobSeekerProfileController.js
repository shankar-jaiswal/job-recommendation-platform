const JobSeekerProfile = require("../models/JobSeekerProfile");

// Create or update job seeker profile
const createOrUpdateProfile = async (req, res) => {
  try {
    const {
      skills,
      education,
      experience,
      preferredLocation,
      expectedSalary,
      preferredJobType,
      bio,
    } = req.body;

    if (
      !skills ||
      !education ||
      experience === undefined ||
      !preferredLocation ||
      !expectedSalary
    ) {
      return res.status(400).json({
        message: "Please provide all required profile fields",
      });
    }

    let profile = await JobSeekerProfile.findOne({ user: req.user._id });

    if (profile) {
      profile.skills = skills;
      profile.education = education;
      profile.experience = experience;
      profile.preferredLocation = preferredLocation;
      profile.expectedSalary = expectedSalary;
      profile.preferredJobType = preferredJobType;
      profile.bio = bio;

      await profile.save();

      return res.status(200).json({
        message: "Profile updated successfully",
        profile,
      });
    }

    profile = await JobSeekerProfile.create({
      user: req.user._id,
      skills,
      education,
      experience,
      preferredLocation,
      expectedSalary,
      preferredJobType,
      bio,
    });

    res.status(201).json({
      message: "Profile created successfully",
      profile,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Get logged-in job seeker's profile
const getMyProfile = async (req, res) => {
  try {
    const profile = await JobSeekerProfile.findOne({
      user: req.user._id,
    }).populate("user", "name email role");

    if (!profile) {
      return res.status(404).json({
        message: "Profile not found",
      });
    }

    res.status(200).json({
      message: "Profile fetched successfully",
      profile,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

module.exports = {
  createOrUpdateProfile,
  getMyProfile,
};