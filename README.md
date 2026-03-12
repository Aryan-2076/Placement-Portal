# 🎓 Smart Placement Portal (PlaceConnect)

A full-stack college placement portal where **admins post internship/job opportunities** and **students can apply** with auto-fill from their profile.

## Tech Stack

| Layer          | Technology                   |
| -------------- | ---------------------------- |
| Frontend       | React.js + Tailwind CSS v4   |
| Backend        | Node.js + Express.js         |
| Database       | MongoDB (Mongoose)           |
| Authentication | JWT (JSON Web Tokens)        |
| File Upload    | Multer (PDF resumes)         |

---

## 📁 Folder Structure

```
LovishDutta/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── adminController.js  # Student management
│   │   ├── applicationController.js # Apply logic + eligibility
│   │   ├── authController.js   # Register/Login
│   │   ├── internshipController.js  # CRUD internships
│   │   └── studentController.js     # Profile management
│   ├── middleware/
│   │   ├── authMiddleware.js   # JWT + role guards
│   │   └── upload.js           # Multer PDF upload
│   ├── models/
│   │   ├── Admin.js
│   │   ├── Application.js
│   │   ├── Internship.js
│   │   └── Student.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── applicationRoutes.js
│   │   ├── authRoutes.js
│   │   ├── internshipRoutes.js
│   │   └── studentRoutes.js
│   ├── uploads/                # Resume storage
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Internships.jsx
│   │   │   ├── MyApplications.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── PostInternship.jsx
│   │   │   ├── Applicants.jsx
│   │   │   └── ManageStudents.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18+)
- **MongoDB** running locally or [MongoDB Atlas](https://www.mongodb.com/atlas)

### 1. Clone & Setup Backend

```bash
cd backend
npm install
```

Edit `.env` if needed:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/smart-placement-portal
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

Start backend:

```bash
npm run dev
```

### 2. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and proxies API calls to `http://localhost:5000`.

---

## 👤 User Roles

### Student
- Register/Login
- Complete profile (name, CGPA, branch, skills, resume)
- Browse internship listings
- One-click apply (auto-fill from profile)
- Track application status

### Admin
- Login
- Post internship opportunities
- View all applicants with filters
- Change application status (pending → shortlisted → selected/rejected)
- Browse student database with filters

---

## 🔐 Creating an Admin Account

Use the API endpoint to create an admin (or use a tool like Postman):

```bash
POST http://localhost:5000/api/auth/admin/register
Content-Type: application/json

{
  "name": "Admin",
  "email": "admin@college.edu",
  "password": "admin123"
}
```

Then login as Admin on the portal using the **Admin** tab on the login page.

---

## 📋 API Endpoints

### Auth
| Method | Endpoint                    | Description          |
| ------ | --------------------------- | -------------------- |
| POST   | `/api/auth/register`        | Student registration |
| POST   | `/api/auth/login`           | Student login        |
| POST   | `/api/auth/admin/register`  | Admin registration   |
| POST   | `/api/auth/admin/login`     | Admin login          |

### Student
| Method | Endpoint              | Description      |
| ------ | --------------------- | ---------------- |
| GET    | `/api/student/profile`| Get profile      |
| PUT    | `/api/student/profile`| Update profile   |

### Internships
| Method | Endpoint               | Description         |
| ------ | ---------------------- | ------------------- |
| GET    | `/api/internships`     | List all            |
| GET    | `/api/internships/:id` | Get by ID           |
| POST   | `/api/internships`     | Create (admin only) |
| DELETE | `/api/internships/:id` | Delete (admin only) |

### Applications
| Method | Endpoint                              | Description              |
| ------ | ------------------------------------- | ------------------------ |
| POST   | `/api/applications/:internshipId`     | Apply for internship     |
| GET    | `/api/applications/my`                | Student's applications   |
| GET    | `/api/applications/all`               | All applications (admin) |
| PUT    | `/api/applications/:id/status`        | Update status (admin)    |

### Admin
| Method | Endpoint                 | Description               |
| ------ | ------------------------ | ------------------------- |
| GET    | `/api/admin/students`    | List students (filterable)|
| GET    | `/api/admin/students/:id`| Get student by ID         |

---

## ✅ Key Features

- **Auto-fill applications** — students fill their profile once, apply with one click
- **Eligibility checks** — CGPA & branch validation before applying
- **Profile completeness check** — ensures resume + required fields are filled
- **PDF resume upload** — secure multer-based file handling
- **Application status tracking** — pending → shortlisted → selected/rejected
- **Student database filters** — search by branch, CGPA, skills
- **Role-based access** — JWT middleware protects all routes
- **Dark premium UI** — glassmorphism, gradients, smooth transitions
