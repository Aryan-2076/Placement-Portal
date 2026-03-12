const Application = require("../models/Application");
const Student = require("../models/Student");
const Internship = require("../models/Internship");

// @desc    Apply for internship (auto-fill from profile)
// @route   POST /api/applications/:internshipId
const applyForInternship = async (req, res) => {
  try {
    const { internshipId } = req.params;
    const studentId = req.user._id;

    // Get student profile
    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Check if profile is complete
    if (!student.cgpa || !student.branch || !student.resume) {
      return res.status(400).json({
        message:
          "Please complete your profile (CGPA, Branch, and Resume are required) before applying.",
      });
    }

    // Get internship
    const internship = await Internship.findById(internshipId);
    if (!internship) {
      return res.status(404).json({ message: "Internship not found" });
    }

    // Check deadline
    if (new Date(internship.deadline) < new Date()) {
      return res
        .status(400)
        .json({ message: "Application deadline has passed" });
    }

    // Check eligibility - CGPA
    if (student.cgpa < internship.minCGPA) {
      return res.status(400).json({
        message: `Not eligible. Minimum CGPA required: ${internship.minCGPA}. Your CGPA: ${student.cgpa}`,
      });
    }

    // Check eligibility - Branch
    if (
      !internship.eligibleBranch.includes("All") &&
      !internship.eligibleBranch.includes(student.branch)
    ) {
      return res.status(400).json({
        message: `Not eligible. Your branch (${student.branch}) is not in the eligible branches.`,
      });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      studentId,
      internshipId,
    });
    if (existingApplication) {
      return res
        .status(400)
        .json({ message: "You have already applied for this internship" });
    }

    // Create application
    const application = await Application.create({
      studentId,
      internshipId,
    });

    res.status(201).json({
      message: "Application submitted successfully!",
      application,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get student's applications
// @route   GET /api/applications/my
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ studentId: req.user._id })
      .populate("internshipId")
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all applications for an internship (Admin)
// @route   GET /api/applications/internship/:internshipId
const getApplicationsByInternship = async (req, res) => {
  try {
    const applications = await Application.find({
      internshipId: req.params.internshipId,
    })
      .populate("studentId", "-password")
      .populate("internshipId")
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all applications (Admin)
// @route   GET /api/applications/all
const getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate("studentId", "-password")
      .populate("internshipId")
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update application status (Admin)
// @route   PUT /api/applications/:id/status
const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["pending", "shortlisted", "rejected", "selected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    application.status = status;
    await application.save();

    res.json({ message: "Status updated", application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  applyForInternship,
  getMyApplications,
  getApplicationsByInternship,
  getAllApplications,
  updateApplicationStatus,
};
