const express = require("express");
const router = express.Router();
const {
  registerStudent,
  loginStudent,
  loginAdmin,
  registerAdmin,
} = require("../controllers/authController");

// Student auth
router.post("/register", registerStudent);
router.post("/login", loginStudent);

// Admin auth
router.post("/admin/register", registerAdmin);
router.post("/admin/login", loginAdmin);

module.exports = router;
