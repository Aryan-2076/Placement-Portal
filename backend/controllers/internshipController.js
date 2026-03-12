const Internship = require("../models/Internship");

// @desc    Get all internships
// @route   GET /api/internships
const getInternships = async (req, res) => {
  try {
    const internships = await Internship.find().sort({ createdAt: -1 });
    res.json(internships);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single internship
// @route   GET /api/internships/:id
const getInternshipById = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);
    if (!internship) {
      return res.status(404).json({ message: "Internship not found" });
    }
    res.json(internship);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create internship (Admin only)
// @route   POST /api/internships
const createInternship = async (req, res) => {
  try {
    const {
      companyName,
      role,
      minCGPA,
      eligibleBranch,
      stipend,
      deadline,
      description,
    } = req.body;

    const internship = await Internship.create({
      companyName,
      role,
      minCGPA,
      eligibleBranch:
        typeof eligibleBranch === "string"
          ? eligibleBranch.split(",").map((b) => b.trim())
          : eligibleBranch,
      stipend,
      deadline,
      description,
    });

    res.status(201).json(internship);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete internship (Admin only)
// @route   DELETE /api/internships/:id
const deleteInternship = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);
    if (!internship) {
      return res.status(404).json({ message: "Internship not found" });
    }
    await internship.deleteOne();
    res.json({ message: "Internship deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getInternships,
  getInternshipById,
  createInternship,
  deleteInternship,
};
