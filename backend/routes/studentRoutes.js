const express = require("express");
const router = express.Router();
const { getProfile, updateProfile } = require("../controllers/studentController");
const { protect, studentOnly } = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

// All routes require authentication + student role
router.get("/profile", protect, studentOnly, getProfile);
router.put(
  "/profile",
  protect,
  studentOnly,
  upload.single("resume"),
  updateProfile
);

module.exports = router;
