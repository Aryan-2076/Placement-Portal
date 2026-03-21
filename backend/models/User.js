const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    role: { type: String, enum: ['student', 'admin'], default: 'student' },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isVerified: { type: Boolean, default: false },
    verificationToken: { type: String },
    
    // Student specifics
    rollNumber: { type: String },
    cgpa: { type: Number },
    branch: { type: String },
    phone: { type: String },
    skills: [{ type: String }],
    linkedin: { type: String },
    github: { type: String },
    resume: { type: String },
    graduationYear: { type: Number },
    profileCompletion: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
