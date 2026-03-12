const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const Admin = require("./models/Admin");
const Student = require("./models/Student");
const Internship = require("./models/Internship");
const Application = require("./models/Application");

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected for seeding...\n");

    // ─── Clear existing data ───
    await Admin.deleteMany({});
    await Student.deleteMany({});
    await Internship.deleteMany({});
    await Application.deleteMany({});
    console.log("✓ Cleared existing data");

    // ─── 1. Create Admin ───
    const adminPassword = await bcrypt.hash("admin123", 10);
    const admin = await Admin.create({
      name: "Lovish Dutta",
      email: "admin@college.edu",
      password: adminPassword,
    });
    console.log("✓ Admin created");
    console.log("  Email:    admin@college.edu");
    console.log("  Password: admin123\n");

    // ─── 2. Create Students ───
    const studentPassword = await bcrypt.hash("student123", 10);

    const studentsData = [
      {
        name: "Aarav Sharma",
        email: "aarav@student.edu",
        password: studentPassword,
        rollNumber: "21CS001",
        phone: "9876543210",
        cgpa: 8.7,
        branch: "Computer Science",
        graduationYear: 2025,
        skills: ["React", "Node.js", "Python", "MongoDB"],
        linkedin: "https://linkedin.com/in/aaravsharma",
        github: "https://github.com/aaravsharma",
        resume: "",
      },
      {
        name: "Priya Patel",
        email: "priya@student.edu",
        password: studentPassword,
        rollNumber: "21IT002",
        phone: "9876543211",
        cgpa: 9.1,
        branch: "Information Technology",
        graduationYear: 2025,
        skills: ["Java", "Spring Boot", "SQL", "React"],
        linkedin: "https://linkedin.com/in/priyapatel",
        github: "https://github.com/priyapatel",
        resume: "",
      },
      {
        name: "Rohan Gupta",
        email: "rohan@student.edu",
        password: studentPassword,
        rollNumber: "21EC003",
        phone: "9876543212",
        cgpa: 7.5,
        branch: "Electronics",
        graduationYear: 2025,
        skills: ["Embedded C", "MATLAB", "Python", "VHDL"],
        linkedin: "https://linkedin.com/in/rohangupta",
        github: "https://github.com/rohangupta",
        resume: "",
      },
      {
        name: "Sneha Reddy",
        email: "sneha@student.edu",
        password: studentPassword,
        rollNumber: "21CS004",
        phone: "9876543213",
        cgpa: 8.2,
        branch: "Computer Science",
        graduationYear: 2026,
        skills: ["Python", "Machine Learning", "TensorFlow", "SQL"],
        linkedin: "https://linkedin.com/in/snehareddy",
        github: "https://github.com/snehareddy",
        resume: "",
      },
      {
        name: "Vikram Singh",
        email: "vikram@student.edu",
        password: studentPassword,
        rollNumber: "21ME005",
        phone: "9876543214",
        cgpa: 7.0,
        branch: "Mechanical",
        graduationYear: 2025,
        skills: ["AutoCAD", "SolidWorks", "ANSYS", "Python"],
        linkedin: "https://linkedin.com/in/vikramsingh",
        github: "https://github.com/vikramsingh",
        resume: "",
      },
      {
        name: "Ananya Mishra",
        email: "ananya@student.edu",
        password: studentPassword,
        rollNumber: "21IT006",
        phone: "9876543215",
        cgpa: 9.4,
        branch: "Information Technology",
        graduationYear: 2026,
        skills: ["React", "TypeScript", "AWS", "Docker", "Node.js"],
        linkedin: "https://linkedin.com/in/ananyamishra",
        github: "https://github.com/ananyamishra",
        resume: "",
      },
      {
        name: "Karan Joshi",
        email: "karan@student.edu",
        password: studentPassword,
        rollNumber: "21CS007",
        phone: "9876543216",
        cgpa: 6.8,
        branch: "Computer Science",
        graduationYear: 2025,
        skills: ["JavaScript", "HTML", "CSS", "Firebase"],
        linkedin: "https://linkedin.com/in/karanjoshi",
        github: "https://github.com/karanjoshi",
        resume: "",
      },
      {
        name: "Divya Nair",
        email: "divya@student.edu",
        password: studentPassword,
        rollNumber: "21EE008",
        phone: "9876543217",
        cgpa: 8.0,
        branch: "Electrical",
        graduationYear: 2026,
        skills: ["MATLAB", "Power Systems", "Python", "C++"],
        linkedin: "https://linkedin.com/in/divyanair",
        github: "https://github.com/divyanair",
        resume: "",
      },
    ];

    const students = await Student.insertMany(studentsData);
    console.log(`✓ ${students.length} Students created (password: student123)`);
    students.forEach((s) => {
      console.log(`  ${s.rollNumber} — ${s.name} (${s.email}) — CGPA: ${s.cgpa} — ${s.branch}`);
    });
    console.log();

    // ─── 3. Create Internships ───
    const internshipsData = [
      {
        companyName: "Google",
        role: "SDE Intern",
        minCGPA: 8.0,
        eligibleBranch: ["Computer Science", "Information Technology"],
        stipend: "₹80,000/month",
        deadline: new Date("2026-05-15"),
        description:
          "Join Google's engineering team as an SDE Intern. Work on large-scale distributed systems, contribute to products used by billions, and collaborate with world-class engineers. Strong DSA and problem-solving skills required.",
      },
      {
        companyName: "Microsoft",
        role: "Software Engineering Intern",
        minCGPA: 7.5,
        eligibleBranch: ["Computer Science", "Information Technology", "Electronics"],
        stipend: "₹75,000/month",
        deadline: new Date("2026-04-30"),
        description:
          "Work with the Azure or Office 365 team on real-world projects. You'll gain hands-on experience with cloud computing, full-stack development, and agile practices. Great mentorship and PPO opportunities.",
      },
      {
        companyName: "Amazon",
        role: "SDE Intern",
        minCGPA: 7.0,
        eligibleBranch: ["Computer Science", "Information Technology"],
        stipend: "₹70,000/month",
        deadline: new Date("2026-06-01"),
        description:
          "Build and optimize scalable microservices at Amazon. Interns work on high-impact projects across AWS, retail, or Alexa. Strong coding, system design, and OOP fundamentals are expected.",
      },
      {
        companyName: "Infosys",
        role: "Systems Engineer Intern",
        minCGPA: 6.5,
        eligibleBranch: ["All"],
        stipend: "₹25,000/month",
        deadline: new Date("2026-05-20"),
        description:
          "Infosys is hiring Systems Engineer Interns across all branches. Gain industry exposure working on enterprise solutions, automation, and digital transformation projects for Fortune 500 clients.",
      },
      {
        companyName: "TCS",
        role: "Digital Intern",
        minCGPA: 6.0,
        eligibleBranch: ["All"],
        stipend: "₹20,000/month",
        deadline: new Date("2026-04-25"),
        description:
          "TCS Digital internship offers exposure to AI, cloud, and IoT projects. Open to all branches. Work in cross-functional teams and build skills valued across industries.",
      },
      {
        companyName: "Flipkart",
        role: "Backend Engineering Intern",
        minCGPA: 7.5,
        eligibleBranch: ["Computer Science", "Information Technology"],
        stipend: "₹60,000/month",
        deadline: new Date("2026-05-10"),
        description:
          "Develop and optimize backend services for Flipkart's massive e-commerce platform. Work with Java/Go microservices, Kafka, and distributed databases. Fast-paced environment with PPO for top performers.",
      },
      {
        companyName: "Tata Motors",
        role: "Mechanical Design Intern",
        minCGPA: 7.0,
        eligibleBranch: ["Mechanical"],
        stipend: "₹30,000/month",
        deadline: new Date("2026-06-15"),
        description:
          "Work on vehicle design and analysis projects at Tata Motors' R&D center. Use SolidWorks, CATIA, and ANSYS for structural and thermal simulations. Ideal for mechanical engineering students passionate about automotive engineering.",
      },
      {
        companyName: "Razorpay",
        role: "Full Stack Intern",
        minCGPA: 8.0,
        eligibleBranch: ["Computer Science", "Information Technology"],
        stipend: "₹50,000/month",
        deadline: new Date("2026-05-05"),
        description:
          "Build fintech products at Razorpay. Work across React, Node.js, and Go services handling millions of transactions. Strong understanding of web technologies and databases required.",
      },
    ];

    const internships = await Internship.insertMany(internshipsData);
    console.log(`✓ ${internships.length} Internships created`);
    internships.forEach((i) => {
      console.log(`  ${i.companyName} — ${i.role} (Min CGPA: ${i.minCGPA}, Deadline: ${i.deadline.toDateString()})`);
    });
    console.log();

    // ─── 4. Create Sample Applications ───
    const applicationsData = [
      {
        studentId: students[0]._id, // Aarav → Google
        internshipId: internships[0]._id,
        status: "shortlisted",
      },
      {
        studentId: students[1]._id, // Priya → Google
        internshipId: internships[0]._id,
        status: "pending",
      },
      {
        studentId: students[0]._id, // Aarav → Microsoft
        internshipId: internships[1]._id,
        status: "pending",
      },
      {
        studentId: students[5]._id, // Ananya → Microsoft
        internshipId: internships[1]._id,
        status: "selected",
      },
      {
        studentId: students[3]._id, // Sneha → Amazon
        internshipId: internships[2]._id,
        status: "pending",
      },
      {
        studentId: students[1]._id, // Priya → Flipkart
        internshipId: internships[5]._id,
        status: "shortlisted",
      },
      {
        studentId: students[6]._id, // Karan → TCS (low CGPA student)
        internshipId: internships[4]._id,
        status: "pending",
      },
      {
        studentId: students[4]._id, // Vikram → Tata Motors
        internshipId: internships[6]._id,
        status: "shortlisted",
      },
      {
        studentId: students[5]._id, // Ananya → Razorpay
        internshipId: internships[7]._id,
        status: "pending",
      },
      {
        studentId: students[3]._id, // Sneha → Infosys
        internshipId: internships[3]._id,
        status: "selected",
      },
    ];

    const applications = await Application.insertMany(applicationsData);
    console.log(`✓ ${applications.length} Applications created\n`);

    // ─── Summary ───
    console.log("═══════════════════════════════════════════");
    console.log("  DATABASE SEEDED SUCCESSFULLY!");
    console.log("═══════════════════════════════════════════");
    console.log();
    console.log("  🔑 ADMIN LOGIN:");
    console.log("     Email:    admin@college.edu");
    console.log("     Password: admin123");
    console.log();
    console.log("  🎓 STUDENT LOGIN (any student):");
    console.log("     Email:    aarav@student.edu");
    console.log("     Password: student123");
    console.log();
    console.log("  Other student emails:");
    console.log("     priya@student.edu, rohan@student.edu,");
    console.log("     sneha@student.edu, vikram@student.edu,");
    console.log("     ananya@student.edu, karan@student.edu,");
    console.log("     divya@student.edu");
    console.log("  (All use password: student123)");
    console.log("═══════════════════════════════════════════\n");

    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seedDB();
