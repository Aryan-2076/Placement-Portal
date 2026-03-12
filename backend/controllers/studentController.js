const Student = require("../models/Student");

// @desc    Get student profile
// @route   GET /api/student/profile
const getProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.user._id).select("-password");
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update student profile
// @route   PUT /api/student/profile
const updateProfile = async (req, res) => {
  try {
    const {
      name,
      phone,
      cgpa,
      branch,
      graduationYear,
      skills,
      linkedin,
      github,
    } = req.body;

    const student = await Student.findById(req.user._id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Update fields
    if (name) student.name = name;
    if (phone) student.phone = phone;
    if (cgpa) student.cgpa = cgpa;
    if (branch) student.branch = branch;
    if (graduationYear) student.graduationYear = graduationYear;
    if (skills) student.skills = typeof skills === "string" ? skills.split(",").map((s) => s.trim()) : skills;
    if (linkedin) student.linkedin = linkedin;
    if (github) student.github = github;

    // Handle resume upload
    if (req.file) {
      student.resume = req.file.filename;
    }

    await student.save();

    res.json({
      message: "Profile updated successfully",
      student: await Student.findById(req.user._id).select("-password"),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProfile, updateProfile };
