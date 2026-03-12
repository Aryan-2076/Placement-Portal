const express = require("express");
const router = express.Router();
const {
  getInternships,
  getInternshipById,
  createInternship,
  deleteInternship,
} = require("../controllers/internshipController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// Public - get all internships
router.get("/", protect, getInternships);
router.get("/:id", protect, getInternshipById);

// Admin only
router.post("/", protect, adminOnly, createInternship);
router.delete("/:id", protect, adminOnly, deleteInternship);

module.exports = router;
