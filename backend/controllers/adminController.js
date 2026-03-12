const Student = require("../models/Student");

// @desc    Get all students (Admin)
// @route   GET /api/admin/students
const getAllStudents = async (req, res) => {
  try {
    const { branch, minCGPA, skill } = req.query;
    let filter = {};

    if (branch) {
      filter.branch = branch;
    }
    if (minCGPA) {
      filter.cgpa = { $gte: parseFloat(minCGPA) };
    }
    if (skill) {
      filter.skills = { $in: [new RegExp(skill, "i")] };
    }

    const students = await Student.find(filter)
      .select("-password")
      .sort({ name: 1 });

    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single student (Admin)
// @route   GET /api/admin/students/:id
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).select("-password");
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllStudents, getStudentById };
