const express = require('express');
const router = express.Router();
const { 
  getAdminDashboard, 
  postInternship, 
  getAllInternships, 
  getApplicants, 
  getStudents, 
  bulkUpdateApplications,
  createInterviewSlot,
  getAllInterviewSlots,
  getAdminInterviews,
  updateInterviewStatus
} = require('../controllers/adminController');
const { protect, adminData } = require('../middleware/authMiddleware');

router.use(protect);
router.use(adminData);

router.get('/dashboard', getAdminDashboard);
router.post('/internship', postInternship);
router.get('/internships', getAllInternships);
router.get('/applicants', getApplicants);
router.get('/students', getStudents);

router.post('/applications/bulk-update', bulkUpdateApplications);

router.post('/interview-slot', createInterviewSlot);
router.get('/interview-slots', getAllInterviewSlots);
router.get('/interviews', getAdminInterviews);
router.put('/interview/:interviewId/status', updateInterviewStatus);

module.exports = router;
