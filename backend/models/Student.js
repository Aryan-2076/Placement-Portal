const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    rollNumber: {
      type: String,
      required: true,
      unique: true,
    },
    role: {
      type: String,
      default: "student",
    },
    // Profile fields (filled later)
    phone: {
      type: String,
      default: "",
    },
    cgpa: {
      type: Number,
      default: 0,
    },
    branch: {
      type: String,
      default: "",
    },
    graduationYear: {
      type: Number,
      default: 0,
    },
    skills: {
      type: [String],
      default: [],
    },
    linkedin: {
      type: String,
      default: "",
    },
    github: {
      type: String,
      default: "",
    },
    resume: {
      type: String, // file path
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
