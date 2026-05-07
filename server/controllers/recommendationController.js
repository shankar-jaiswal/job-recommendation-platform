const Job = require("../models/Job");
const JobSeekerProfile = require("../models/JobSeekerProfile");

// Get recommended jobs for logged-in job seeker
const getRecommendedJobs = async (req, res) => {
  try {
    const profile = await JobSeekerProfile.findOne({ user: req.user._id });

    if (!profile) {
      return res.status(404).json({
        message: "Please create your job seeker profile first",
      });
    }

    const approvedJobs = await Job.find({ status: "approved" }).populate(
      "employer",
      "name email"
    );

    const recommendedJobs = approvedJobs.map((job) => {
      let score = 0;

      // 1. Skills match = 50 points
      const seekerSkills = profile.skills.map((skill) => skill.toLowerCase());
      const jobSkills = job.requiredSkills.map((skill) => skill.toLowerCase());

      const matchedSkills = jobSkills.filter((skill) =>
        seekerSkills.includes(skill)
      );

      const skillScore =
        jobSkills.length > 0 ? (matchedSkills.length / jobSkills.length) * 50 : 0;

      score += skillScore;

      // 2. Education match = 15 points
      if (
        profile.education.toLowerCase() === job.education.toLowerCase()
      ) {
        score += 15;
      }

      // 3. Experience match = 15 points
      if (profile.experience >= job.experienceRequired) {
        score += 15;
      }

      // 4. Location match = 10 points
      if (
        profile.preferredLocation.toLowerCase() === job.location.toLowerCase()
      ) {
        score += 10;
      }

      // 5. Job type match = 10 points
      if (profile.preferredJobType === job.jobType) {
        score += 10;
      }

      return {
        job,
        matchScore: Math.round(score),
        matchedSkills,
      };
    });

    const sortedRecommendations = recommendedJobs
      .filter((item) => item.matchScore > 0)
      .sort((a, b) => b.matchScore - a.matchScore);

    res.status(200).json({
      message: "Recommended jobs fetched successfully",
      count: sortedRecommendations.length,
      recommendations: sortedRecommendations,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

module.exports = {
  getRecommendedJobs,
};