const User = require('../models/User');
const Internship = require('../models/Internship');
const Application = require('../models/Application');
const Notification = require('../models/Notification');
const Interview = require('../models/Interview');
const InterviewSlot = require('../models/InterviewSlot');
const sendEmail = require('../utils/emailService');

const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { rollNumber, cgpa, branch, phone, skills, linkedin, github, graduationYear, resume } = req.body;
    
    // Calculate profile completion
    let completion = 0;
    const fields = [rollNumber, cgpa, branch, phone, skills, linkedin, github, graduationYear, resume];
    const filledFields = fields.filter(f => f && (Array.isArray(f) ? f.length > 0 : true)).length;
    completion = Math.round((filledFields / fields.length) * 100);

    const user = await User.findByIdAndUpdate(
      userId,
      { rollNumber, cgpa, branch, phone, skills, linkedin, github, graduationYear, resume, profileCompletion: completion },
      { new: true }
    );
    
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getEligibleInternships = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Find all internships
    const internships = await Internship.find().sort({ createdAt: -1 });

    // Get all applications by this student to build a Set of applied internship IDs
    const applications = await Application.find({ studentId: req.user.id }).select('internshipId');
    const appliedIds = new Set(applications.map(a => a.internshipId.toString()));

    const processed = internships.map(internship => {
      let isEligible = true;
      let reason = '';

      if (user.cgpa < internship.minCGPA) {
        isEligible = false;
        reason = 'CGPA less than required.';
      } else if (internship.eligibleBranch && internship.eligibleBranch.length > 0 && !internship.eligibleBranch.includes(user.branch)) {
        isEligible = false;
        reason = 'Branch not eligible.';
      }

      if (new Date() > new Date(internship.deadline)) {
        isEligible = false;
        reason = 'Deadline passed.';
      }

      return {
        ...internship._doc,
        isEligible,
        reason,
        hasApplied: appliedIds.has(internship._id.toString())
      };
    });

    res.status(200).json(processed);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


const applyForInternship = async (req, res) => {
  try {
    const { internshipId } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    const internship = await Internship.findById(internshipId);

    if (!internship) return res.status(404).json({ message: 'Internship not found' });

    // Validate requirements
    if (user.profileCompletion < 100) {
      return res.status(400).json({ message: 'Please complete your profile first' });
    }

    if (user.cgpa < internship.minCGPA) {
      return res.status(400).json({ message: 'Not eligible due to CGPA' });
    }

    if (internship.eligibleBranch && internship.eligibleBranch.length > 0 && !internship.eligibleBranch.includes(user.branch)) {
      return res.status(400).json({ message: 'Not eligible due to branch' });
    }

    if (new Date() > new Date(internship.deadline)) {
      return res.status(400).json({ message: 'Deadline passed' });
    }

    const existingApplication = await Application.findOne({ studentId: userId, internshipId });
    if (existingApplication) {
      return res.status(400).json({ message: 'Already applied' });
    }

    const application = await Application.create({
      studentId: userId,
      internshipId
    });

    const msg = `You have successfully applied for ${internship.role} at ${internship.companyName}`;
    
    // Create In-App Notification
    await Notification.create({
      userId,
      message: msg,
      type: 'application'
    });

    // Notify via Sockets (optional)
    const io = req.app.get('io');
    if (io) io.to(userId.toString()).emit('notification', { message: msg });

    // Send Email
    await sendEmail({
      to: user.email,
      subject: 'Application Successful',
      text: msg,
      html: `<p>${msg}</p>`
    });

    res.status(201).json(application);

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getAppliedInternships = async (req, res) => {
  try {
    const applications = await Application.find({ studentId: req.user.id }).populate('internshipId');
    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getDashboardAnalytics = async (req, res) => {
  try {
    const applications = await Application.find({ studentId: req.user.id });
    const total = applications.length;
    const shortlisted = applications.filter(a => a.status === 'Shortlisted').length;
    const rejected = applications.filter(a => a.status === 'Rejected').length;
    const selected = applications.filter(a => a.status === 'Selected').length;
    const pending = applications.filter(a => a.status === 'Pending').length;

    const rate = total > 0 ? Math.round((selected / total) * 100) : 0;

    res.status(200).json({
      totalApplications: total,
      shortlisted,
      rejected,
      selected,
      pending,
      successRate: rate
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const bookInterviewSlot = async (req, res) => {
  try {
    const { slotId, internshipId } = req.body;
    const userId = req.user.id;

    // Verify application status
    const app = await Application.findOne({ studentId: userId, internshipId, status: 'Shortlisted' });
    if (!app) return res.status(403).json({ message: 'You are not shortlisted for this internship' });

    const slot = await InterviewSlot.findById(slotId);
    if (!slot || slot.isBooked) return res.status(400).json({ message: 'Slot unavailable' });

    slot.isBooked = true;
    await slot.save();

    const interview = await Interview.create({
      studentId: userId,
      internshipId,
      slotId,
      meetingLink: slot.meetingLink,
      status: 'Scheduled'
    });

    const user = await User.findById(userId);
    const internship = await Internship.findById(internshipId);

    const msg = `Your interview for ${internship.companyName} is scheduled on ${new Date(slot.date).toDateString()} at ${slot.time}. Link: ${slot.meetingLink}`;

    await Notification.create({
      userId,
      message: msg,
      type: 'interview'
    });

    await sendEmail({
      to: user.email,
      subject: 'Interview Scheduled',
      text: msg,
      html: `<p>${msg}</p>`
    });

    res.status(201).json(interview);

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getAvailableSlots = async (req, res) => {
  try {
    const { internshipId } = req.params;
    const slots = await InterviewSlot.find({ internshipId, isBooked: false });
    res.status(200).json(slots);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getStudentInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({ studentId: req.user.id })
      .populate('internshipId', 'companyName role')
      .populate('slotId', 'date time meetingLink');
    res.status(200).json(interviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  updateProfile,
  getEligibleInternships,
  applyForInternship,
  getAppliedInternships,
  getDashboardAnalytics,
  bookInterviewSlot,
  getAvailableSlots,
  getStudentInterviews
};
