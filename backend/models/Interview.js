const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    internshipId: { type: mongoose.Schema.Types.ObjectId, ref: 'Internship', required: true },
    slotId: { type: mongoose.Schema.Types.ObjectId, ref: 'InterviewSlot', required: true },
    meetingLink: { type: String },
    status: { type: String, enum: ['Scheduled', 'Completed', 'Selected', 'Rejected'], default: 'Scheduled' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Interview', interviewSchema);
