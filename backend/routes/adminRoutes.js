const express = require("express");
const router = express.Router();
const {
  getAllStudents,
  getStudentById,
} = require("../controllers/adminController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// Admin only routes
router.get("/students", protect, adminOnly, getAllStudents);
router.get("/students/:id", protect, adminOnly, getStudentById);

module.exports = router;
