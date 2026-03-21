const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema(
  {
    companyName: { type: String, required: true },
    role: { type: String, required: true },
    minCGPA: { type: Number, required: true },
    eligibleBranch: [{ type: String }],
    stipend: { type: String, required: true },
    deadline: { type: Date, required: true },
    description: { type: String },
    createdByAdmin: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Internship', internshipSchema);
