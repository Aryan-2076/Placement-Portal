const express = require("express");
const router = express.Router();
const {
  applyForInternship,
  getMyApplications,
  getApplicationsByInternship,
  getAllApplications,
  updateApplicationStatus,
} = require("../controllers/applicationController");
const {
  protect,
  studentOnly,
  adminOnly,
} = require("../middleware/authMiddleware");

// Student routes
router.post("/:internshipId", protect, studentOnly, applyForInternship);
router.get("/my", protect, studentOnly, getMyApplications);

// Admin routes
router.get("/all", protect, adminOnly, getAllApplications);
router.get(
  "/internship/:internshipId",
  protect,
  adminOnly,
  getApplicationsByInternship
);
router.put("/:id/status", protect, adminOnly, updateApplicationStatus);

module.exports = router;
