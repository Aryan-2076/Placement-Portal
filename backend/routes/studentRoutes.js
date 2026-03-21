const express = require('express');
const router = express.Router();
const { 
  updateProfile, 
  getEligibleInternships, 
  applyForInternship, 
  getAppliedInternships, 
  getDashboardAnalytics,
  bookInterviewSlot,
  getAvailableSlots,
  getStudentInterviews
} = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');

router.put('/profile', protect, updateProfile);
router.get('/internships', protect, getEligibleInternships);
router.post('/apply', protect, applyForInternship);
router.get('/applications', protect, getAppliedInternships);
router.get('/analytics', protect, getDashboardAnalytics);

router.get('/interviews/slots/:internshipId', protect, getAvailableSlots);
router.post('/interviews/book', protect, bookInterviewSlot);
router.get('/interviews', protect, getStudentInterviews);

module.exports = router;
