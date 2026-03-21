const User = require('../models/User');
const Internship = require('../models/Internship');
const Application = require('../models/Application');
const Notification = require('../models/Notification');
const Interview = require('../models/Interview');
const InterviewSlot = require('../models/InterviewSlot');
const sendEmail = require('../utils/emailService');

const getAdminDashboard = async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalInternships = await Internship.countDocuments();
    const applications = await Application.find();

    const stats = {
      totalStudents,
      totalInternships,
      totalApplications: applications.length,
      shortlisted: applications.filter(a => a.status === 'Shortlisted').length,
      rejected: applications.filter(a => a.status === 'Rejected').length,
      selected: applications.filter(a => a.status === 'Selected').length,
    };

    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const postInternship = async (req, res) => {
  try {
    const { companyName, role, minCGPA, eligibleBranch, stipend, deadline, description } = req.body;
    
    const internship = await Internship.create({
      companyName,
      role,
      minCGPA,
      eligibleBranch,
      stipend,
      deadline,
      description,
      createdByAdmin: req.user.id
    });

    res.status(201).json(internship);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getAllInternships = async (req, res) => {
  try {
    const internships = await Internship.find().sort({ createdAt: -1 });
    res.status(200).json(internships);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getApplicants = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate('studentId', 'name rollNumber cgpa branch resume skills')
      .populate('internshipId', 'companyName role');
    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getStudents = async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password');
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const bulkUpdateApplications = async (req, res) => {
  try {
    const { applicationIds, status } = req.body; // array of Application ObjectIds

    if (!['Shortlisted', 'Rejected', 'Selected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const applications = await Application.find({ _id: { $in: applicationIds } })
      .populate('studentId')
      .populate('internshipId');

    // Update all
    await Application.updateMany(
      { _id: { $in: applicationIds } },
      { $set: { status } }
    );

    // Notify users
    const io = req.app.get('io');
    
    for (const app of applications) {
      const msg = `Your application status for ${app.internshipId.companyName} is now ${status}`;

      await Notification.create({
        userId: app.studentId._id,
        message: msg,
        type: 'application'
      });

      if (io) io.to(app.studentId._id.toString()).emit('notification', { message: msg });

      await sendEmail({
        to: app.studentId.email,
        subject: 'Application Status Update',
        text: msg,
        html: `<p>${msg}</p>`
      });
    }

    res.status(200).json({ message: `Successfully updated ${applicationIds.length} applications to ${status}` });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


const createInterviewSlot = async (req, res) => {
  try {
    const { internshipId, date, time, meetingLink } = req.body;

    const slot = await InterviewSlot.create({
      internshipId,
      date,
      time,
      meetingLink
    });

    res.status(201).json(slot);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getAllInterviewSlots = async (req, res) => {
  try {
    const slots = await InterviewSlot.find()
      .populate('internshipId', 'companyName role')
      .sort({ createdAt: -1 });
    res.status(200).json(slots);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getAdminInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find()
      .populate('studentId', 'name rollNumber email branch cgpa')
      .populate('internshipId', 'companyName role')
      .populate('slotId', 'date time meetingLink');
    res.status(200).json(interviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateInterviewStatus = async (req, res) => {
  try {
    const { interviewId } = req.params;
    const { status } = req.body; // Completed, Selected, Rejected

    const interview = await Interview.findByIdAndUpdate(interviewId, { status }, { new: true })
      .populate('studentId')
      .populate('internshipId');

    if (!interview) return res.status(404).json({ message: 'Interview not found' });

    // Handle cascade if candidate is Selected from interview
    if (status === 'Selected' || status === 'Rejected') {
      const appStatus = status === 'Selected' ? 'Selected' : 'Rejected';
      await Application.updateOne(
        { studentId: interview.studentId._id, internshipId: interview.internshipId._id },
        { status: appStatus }
      );
    }

    const msg = `Your interview status for ${interview.internshipId.companyName} has been updated to ${status}.`;

    await Notification.create({
      userId: interview.studentId._id,
      message: msg,
      type: 'interview'
    });

    await sendEmail({
      to: interview.studentId.email,
      subject: 'Interview Status Update',
      text: msg,
      html: `<p>${msg}</p>`
    });

    res.status(200).json(interview);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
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
};
