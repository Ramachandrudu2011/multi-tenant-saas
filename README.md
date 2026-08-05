Multi-Tenant SaaS Platform

A modern Multi-Tenant SaaS (Software as a Service) web application built using the MERN Stack. The project provides a secure admin panel with tenant management, user authentication, and a scalable architecture for managing multiple tenants from a single platform.

👨‍💻 Team Members
Yashvir Singh Parihar
Ramachandrudu Chakali
Aashu Tiwari

📌 Project Overview
The Multi-Tenant SaaS Platform is designed to allow administrators to manage multiple tenants efficiently through a centralized dashboard. The application follows a modular architecture with secure authentication and complete CRUD functionality for tenant management.

🚀 Features
Authentication
User Registration
User Login
JWT Authentication
Password Encryption using BCrypt
Role-Based Authentication
Admin Dashboard
Responsive Sidebar
Dashboard Header
Statistics Cards
Clean UI Layout
Tenant Management
Add Tenant
View All Tenants
Update Tenant Details
Delete Tenant
MySQL Database Integration
API Features
RESTful APIs
Express.js Backend
Axios API Integration
Error Handling
Modular Project Structure

🛠 Tech Stack
Frontend
React.js
Vite
React Router DOM
Axios
CSS3
Backend
Node.js
Express.js
JWT
BCrypt
Dotenv
Database
MySQL
Tools
Git
GitHub
VS Code
Postman

Project Structure
multi-tenant-saas/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   ├── assets/
│   │   └── App.jsx
│   └── package.json
│
├── e-com_api/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── models/
│   ├── uploads/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
└── README.md
📊 Completed Modules
✅ User Authentication
✅ JWT Authentication
✅ Admin Dashboard
✅ Tenant Management (CRUD)
✅ REST API Integration
✅ MySQL Database Connectivity
🚧 Upcoming Modules
Product Management
Order Management
Subscription Management
Payment Integration
Reports & Analytics
User Profile Management
Settings Module

⚙️ Installation
Clone Repository
git clone <repository-url>
Frontend
cd client
npm install
npm run dev
Backend
cd e-com_api
npm install
npm run dev
🔐 Environment Variables

Create a .env file inside the backend folder.

PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=multitenant_saas
JWT_SECRET=your_secret_key

📡 API Endpoints
Authentication
POST /api/auth/register
POST /api/auth/login
Tenant
POST   /api/tenant/add
GET    /api/tenant/all
PUT    /api/tenant/update/:id
DELETE /api/tenant/delete/:id

🎯 Current Progress
Module	Status
Authentication	✅ Completed
Dashboard UI	✅ Completed
Tenant CRUD	✅ Completed
Product Module	🔄 In Progress
Orders	⏳ Pending
Subscription	⏳ Pending

🤝 Contributors
Yashvir Singh Parihar – Frontend Development, Backend APIs, GitHub Integration
Ramachandrudu Chakali – Full Stack Development, Project Architecture, Database Design
Aashu Tiwari – UI Development, Testing, Documentation

📄 License
This project is developed for educational and internship purposes.

⭐ If you found this project useful, don't forget to star the repository on GitHub!
