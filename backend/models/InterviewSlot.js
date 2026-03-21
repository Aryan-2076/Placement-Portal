const mongoose = require('mongoose');

const interviewSlotSchema = new mongoose.Schema(
  {
    internshipId: { type: mongoose.Schema.Types.ObjectId, ref: 'Internship', required: true },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    meetingLink: { type: String },
    isBooked: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model('InterviewSlot', interviewSlotSchema);
