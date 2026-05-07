# Job Recommendation Platform

A full-stack MERN web application developed for the thesis project:

**“Development of a Web-Based Job Recommendation Platform Using Intelligent Matching Algorithms.”**

This platform helps job seekers find suitable jobs based on their skills, education, experience, location, salary expectation, and job preferences. It also allows employers to post jobs and manage applicants, while administrators manage job approvals and platform statistics.

---

## Features

### Job Seeker Features

- Register and login
- Create and update profile
- Browse approved jobs
- Search and filter jobs
- Apply for jobs
- View application status
- View recommended jobs
- Receive notifications

### Employer Features

- Register and login
- Post jobs
- View own posted jobs
- Edit and delete jobs
- View applicants
- Update application status
- Receive notifications when job seekers apply

### Admin Features

- Admin login
- View dashboard statistics
- View all jobs
- Approve job posts
- Reject job posts
- Monitor pending, approved, and rejected jobs

---

## Intelligent Matching Algorithm

The job recommendation system calculates a match score based on:

- Skills match
- Education match
- Experience match
- Location preference
- Job type preference

Only approved jobs are recommended to job seekers.

---

## Tech Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- React Icons

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt.js

### Database

- MongoDB Atlas

---

## Project Structure

```text
job-recommendation-platform/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

---

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/shankar-jaiswal/job-recommendation-platform.git
cd job-recommendation-platform
```

---

## Backend Setup

Go to the server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

Start backend server:

```bash
npm run dev
```

Backend will run on:

```text
http://localhost:5000
```

---

## Frontend Setup

Open another terminal and go to the client folder:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start frontend:

```bash
npm run dev
```

Frontend will run on:

```text
http://localhost:5173
```

---

## Important Notes

- The `.env` file is not included in GitHub for security reasons.
- MongoDB connection string must be added manually in `server/.env`.
- Public users can register only as job seekers or employers.
- Admin account should be created manually by the developer.
- Job seekers can only see approved jobs.
- Admin can see all jobs: pending, approved, and rejected.

---

## Main API Routes

### Authentication

```text
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/profile
```

### Jobs

```text
GET    /api/jobs
GET    /api/jobs/:id
POST   /api/jobs
PUT    /api/jobs/:id
DELETE /api/jobs/:id
GET    /api/jobs/my-jobs
GET    /api/jobs/admin/all
PUT    /api/jobs/:id/approve
PUT    /api/jobs/:id/reject
```

### Job Seeker Profile

```text
POST /api/jobseeker-profile
GET  /api/jobseeker-profile/me
```

### Applications

```text
POST /api/applications
GET  /api/applications/my-applications
GET  /api/applications/job/:jobId
PUT  /api/applications/:applicationId/status
```

### Recommendations

```text
GET /api/recommendations
```

### Notifications

```text
GET /api/notifications
PUT /api/notifications/:id/read
```

### Admin

```text
GET /api/admin/stats
```

---

## System Workflow

1. Employer registers and posts a job.
2. Job status is set to pending.
3. Admin reviews the job.
4. Admin approves or rejects the job.
5. Approved jobs become visible to job seekers.
6. Job seeker creates a profile.
7. System recommends jobs based on profile data.
8. Job seeker applies for a job.
9. Employer views applicants.
10. Employer updates application status.
11. Job seeker receives notification.

---

## Thesis Objective

The objective of this project is to develop a full-stack web-based job recommendation platform for job seekers, employers, and administrators using intelligent matching algorithms to provide personalized job suggestions.

The system includes secure JWT authentication, job posting and application management, advanced search and filtering, applicant tracking, notifications, and admin control.

---


## License

This project is developed for academic thesis purposes.
