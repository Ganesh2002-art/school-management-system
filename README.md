 School Management Mini System

A full-stack web application to manage students and tasks (assignments/homework).



 Features

 Authentication

Admin login using JWT
 Protected routes (only logged-in users can access dashboard)

Student Management

Add new students
Edit student details
 Delete students
 View all students

 Task / Assignment Management

 Assign tasks to students
 Update task details
 Mark tasks as completed
 Delete tasks
 View all tasks

Dashboard

 Total Students
 Total Tasks
 Completed Tasks
 Pending Tasks



Tech Stack

Frontend

React (Vite)
Axios
 React Router DOM


Backend

Node.js
Express.js

Database

 MySQL



 Project Structure

bash
school-management-system/
│
├── client/        # React frontend
├── server/        # Node.js backend
└── README.md



 Setup Instructions

Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/school-management-system.git
cd school-management-system




Backend Setup

bash
cd server
npm install


Create `.env` file in `server/`:

env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=school_management

JWT_SECRET=your_secret_key
```

Run backend:

bash
npm run dev


Backend runs at:


http://localhost:5000




 Database Setup

Create database:

sql
CREATE DATABASE school_management;


Create tables (example):

sql
CREATE TABLE admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100),
  password VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


Insert admin:

sql
INSERT INTO admins (name, email, password)
VALUES ('Admin', 'admin@gmail.com', '$2b$10$cN/LiHBmWozHCIf/G4.9c.veLGtDFhErkoicBLyWhM/7dgJN8cGe2');


Password:


123456




 Frontend Setup

bash
cd client
npm install
npm run dev


Frontend runs at:


http://localhost:5173




 Login Credentials

txt
Email: admin@gmail.com
Password: 123456




API Endpoints (Sample)

Auth

POST `/api/auth/login`

 Students

GET `/api/students`
 POST `/api/students`
 PUT `/api/students/:id`
DELETE `/api/students/:id`

Tasks

 GET `/api/tasks`
POST `/api/tasks`
 PUT `/api/tasks/:id`
PATCH `/api/tasks/:id/status`
DELETE `/api/tasks/:id`

Dashboard

GET `/api/dashboard/stats`





Developed as part of technical assignment.


