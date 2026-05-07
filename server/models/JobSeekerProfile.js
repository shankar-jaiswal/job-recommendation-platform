const mongoose = require("mongoose");

const jobSeekerProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    skills: {
      type: [String],
      required: true,
    },

    education: {
      type: String,
      required: true,
    },

    experience: {
      type: Number,
      required: true,
    },

    preferredLocation: {
      type: String,
      required: true,
    },

    expectedSalary: {
      type: Number,
      required: true,
    },

    preferredJobType: {
      type: String,
      enum: ["Full-time", "Part-time", "Internship", "Remote", "Contract"],
      default: "Full-time",
    },

    bio: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("JobSeekerProfile", jobSeekerProfileSchema);