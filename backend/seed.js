const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const User = require('./models/User');
const Internship = require('./models/Internship');
const Application = require('./models/Application');
const InterviewSlot = require('./models/InterviewSlot');
const Interview = require('./models/Interview');
const Notification = require('./models/Notification');

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB...');

    // Clear existing data
    await User.deleteMany();
    await Internship.deleteMany();
    await Application.deleteMany();
    await InterviewSlot.deleteMany();
    await Interview.deleteMany();
    await Notification.deleteMany();
    console.log('Existing DB cleared.');

    const hashedPassword = await bcrypt.hash('123456', 10);

    // 1. Create Users
    const admin = await User.create({
      name: 'Placement Admin',
      email: 'admin@college.edu',
      password: hashedPassword,
      role: 'admin',
      isVerified: true
    });

    const student1 = await User.create({
      name: 'John Doe',
      email: 'john@student.edu',
      password: hashedPassword,
      role: 'student',
      isVerified: true,
      rollNumber: 'CS1001',
      cgpa: 8.5,
      branch: 'CSE',
      phone: '9876543210',
      skills: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
      linkedin: 'https://linkedin.com/in/johndoe',
      github: 'https://github.com/johndoe',
      graduationYear: 2026,
      resume: 'https://example.com/resume.pdf',
      profileCompletion: 100
    });

    const student2 = await User.create({
      name: 'Jane Smith',
      email: 'jane@student.edu',
      password: hashedPassword,
      role: 'student',
      isVerified: true,
      rollNumber: 'IT1002',
      cgpa: 9.1,
      branch: 'IT',
      phone: '9876543211',
      skills: ['Python', 'Machine Learning', 'Data Structures', 'SQL'],
      linkedin: 'https://linkedin.com/in/janesmith',
      github: 'https://github.com/janesmith',
      graduationYear: 2026,
      resume: 'https://example.com/resume2.pdf',
      profileCompletion: 100
    });
    console.log('Users created.');

    // 2. Create Internships
    const internship1 = await Internship.create({
      companyName: 'Google',
      role: 'Software Engineering Intern',
      minCGPA: 8.0,
      eligibleBranch: ['CSE', 'IT', 'ECE'],
      stipend: '₹1,00,000/month',
      deadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days from now
      description: 'Develop scalable web applications and work on cloud infrastructure logic. Requires strong data structures and algorithms background.',
      createdByAdmin: admin._id
    });

    const internship2 = await Internship.create({
      companyName: 'Microsoft',
      role: 'Product Management Intern',
      minCGPA: 7.5,
      eligibleBranch: ['CSE', 'IT', 'ECE', 'EE', 'ME', 'CE'],
      stipend: '₹80,000/month',
      deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
      description: 'Analyze user requirements, draft feature specifications, and collaborate continuously with engineering teams.',
      createdByAdmin: admin._id
    });
    
    const internship3 = await Internship.create({
      companyName: 'Amazon',
      role: 'Frontend Developer',
      minCGPA: 8.5,
      eligibleBranch: ['CSE', 'IT'],
      stipend: '₹90,000/month',
      deadline: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // Expired 2 days ago
      description: 'Build user interfaces with modern React frameworks in a fast-paced retail ecosystem.',
      createdByAdmin: admin._id
    });
    console.log('Internships created.');

    // 3. Create Applications
    const app1 = await Application.create({
      studentId: student1._id,
      internshipId: internship1._id,
      status: 'Shortlisted'
    });

    const app2 = await Application.create({
      studentId: student2._id,
      internshipId: internship2._id,
      status: 'Pending'
    });
    console.log('Applications tracked.');

    // 4. Create Interview Slots
    const slot1 = await InterviewSlot.create({
      internshipId: internship1._id,
      date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      time: '10:00 AM',
      meetingLink: 'https://meet.google.com/abc-defg-hij',
      isBooked: false
    });

    const slot2 = await InterviewSlot.create({
      internshipId: internship1._id,
      date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      time: '11:00 AM',
      meetingLink: 'https://meet.google.com/xyz-cvbn-mkl',
      isBooked: false
    });
    console.log('Interview slots dispatched.');

    // 5. Create some notifications
    await Notification.create({
      userId: student1._id,
      message: 'You have been successfully shortlisted for Google - Software Engineering Intern!',
      type: 'application'
    });

    console.log('\n===========================================');
    console.log('DATABASE SUCCESSFULLY SEEDED! 🚀');
    console.log('===========================================');
    console.log('--- ADMIN ---');
    console.log('Email: admin@college.edu | Password: 123456');
    console.log('\n--- STUDENTS ---');
    console.log('Email: john@student.edu | Password: 123456');
    console.log('Email: jane@student.edu | Password: 123456');
    console.log('===========================================\n');
    
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
