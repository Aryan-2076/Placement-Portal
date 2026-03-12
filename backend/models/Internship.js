const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: true,
    },
    minCGPA: {
      type: Number,
      required: true,
    },
    eligibleBranch: {
      type: [String],
      required: true,
    },
    stipend: {
      type: String,
      required: true,
    },
    deadline: {
      type: Date,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Internship", internshipSchema);
