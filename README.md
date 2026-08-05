# 🏢 Multi-Tenant SaaS Platform

<p align="center">
  <h3 align="center">A Full Stack Multi-Tenant SaaS Web Application</h3>
  <p align="center">
    Built with React, Node.js, Express.js and MySQL
  </p>
</p>

---

## 👨‍💻 Team Members

| Name | Role |
|------|------|
| **Yashvir Singh Parihar** | Frontend Development, Backend APIs & GitHub |
| **Ramachandrudu Chakali** | Full Stack Development & Database Design |
| **Aashu Tiwari** | UI Development, Testing & Documentation |

---

# 📖 Project Overview

The **Multi-Tenant SaaS Platform** is a scalable web application that allows multiple organizations (tenants) to operate independently on a shared system while maintaining complete data isolation. The project provides secure authentication, tenant management, and an admin dashboard with CRUD operations.

---

# 🏗️ Project Architecture

> Save the architecture image inside:
>
> `docs/project-architecture.png`

<p align="center">
  <img src="docs/project-architecture.png" width="900" alt="Project Architecture"/>
</p>

---

# ✨ Features

### 🔐 Authentication
- User Registration
- User Login
- JWT Authentication
- Password Encryption (BCrypt)
- Role-Based Access

### 📊 Admin Dashboard
- Responsive Sidebar
- Dashboard Header
- Dashboard Cards
- Modern UI

### 🏢 Tenant Management
- Add Tenant
- View Tenants
- Update Tenant
- Delete Tenant
- MySQL Integration

### ⚙ Backend
- REST APIs
- Express.js
- JWT Security
- Modular Architecture

---

# 🛠 Tech Stack

## Frontend
- React.js
- Vite
- React Router DOM
- Axios
- CSS3

## Backend
- Node.js
- Express.js
- JWT
- BCrypt
- Dotenv

## Database
- MySQL

## Version Control
- Git
- GitHub

---

# 📂 Project Structure

```text
multi-tenant-saas
│
├── client
│   ├── src
│   │   ├── assets
│   │   ├── components
│   │   ├── context
│   │   ├── pages
│   │   ├── services
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── e-com_api
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── uploads
│   ├── utils
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

# 📡 API Endpoints

## Authentication

```
POST   /api/auth/register
POST   /api/auth/login
```

## Tenant

```
POST   /api/tenant/add
GET    /api/tenant/all
PUT    /api/tenant/update/:id
DELETE /api/tenant/delete/:id
```

---

# 📊 Current Progress

| Module | Status |
|---------|--------|
| Authentication | ✅ Completed |
| Dashboard | ✅ Completed |
| Tenant CRUD | ✅ Completed |
| Product Module | 🚧 In Progress |
| Orders | ⏳ Pending |
| Subscription | ⏳ Pending |

---

# 🚀 Installation

## Clone Repository

```bash
git clone <repository-url>
```

## Frontend

```bash
cd client
npm install
npm run dev
```

## Backend

```bash
cd e-com_api
npm install
npm run dev
```

---

# 🔑 Environment Variables

Create a `.env` file inside **e-com_api**.

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=multitenant_saas

JWT_SECRET=your_secret_key
```

---

# 🤝 Contributors

- **Yashvir Singh Parihar**
- **Ramachandrudu Chakali**
- **Aashu Tiwari**

---

# 📜 License

This project is developed for educational and internship purposes.

---

<p align="center">
⭐ If you like this project, don't forget to give it a star on GitHub!
</p>
