# Multi-Tenant SaaS Management System

A full-stack Multi-Tenant SaaS Management System built using React.js, Node.js, Express.js and MySQL.

The platform allows an Admin to manage multiple Tenants, while each Tenant manages its own products, customers and orders. Customers can browse products, place orders and track their orders.


## Project Overview

The system provides three main roles:

- Admin – Manages the complete SaaS platform and Tenants.
- Tenant – Manages its own store, products, customers and orders.
- Customer – Browses products, places orders and tracks order history.


## Main Features

### Admin

- Admin Dashboard
- Platform Statistics
- Tenant Management
- Add, Edit and Delete Tenants
- Activate and Suspend Tenants
- Users, Products and Orders Overview
- Revenue Overview
- Subscription Plan Overview

### Tenant

- Tenant Dashboard
- Product CRUD Management
- Customer Management
- Order Management
- Order Status Management
- Revenue and Business Statistics
- Tenant-specific Data Access

### Customer

- Customer Registration and Login
- Browse Products
- Place Orders
- My Orders
- Order History
- Order Status Tracking
- Logout


## Authentication and Security

- JWT Authentication
- BCrypt Password Encryption
- Role-Based Access Control
- Protected Routes
- Admin, Tenant and Customer Roles
- Suspended Tenant Login Restriction
- Tenant-specific Data Handling


## Order Management

Tenants can manage customer orders using the following statuses:

Pending → Processing → Delivered

Orders can also be cancelled when required.

Customers can view their order status from the My Orders section.


## Multi-Tenant Architecture

Each Tenant has its own business data identified using tenant_id.

Tenant A
- Products
- Customers
- Orders

Tenant B
- Products
- Customers
- Orders

This keeps Tenant business data logically separated.


## Database

The project uses MySQL.

Main Tables:

- users
- tenants
- products
- orders

User Roles:

- admin
- tenant
- customer


## Technology Stack

### Frontend

- React.js
- Vite
- React Router DOM
- Axios
- JavaScript
- CSS

### Backend

- Node.js
- Express.js
- REST APIs
- JWT
- BCrypt

### Database

- MySQL
- MySQL2

### Tools

- Git
- GitHub
- VS Code
- npm
- Nodemon


## Project Architecture

React.js Frontend
        |
      Axios
        |
Express.js REST API
        |
Authentication and Middleware
        |
      MySQL


## Project Structure

client/
    components/
    pages/
        admin/
        tenant/
        customer/
    services/
    App.jsx

server/
    config/
    controllers/
    middleware/
    routes/
    server.js


## Setup

### Backend

cd server
npm install
npm run dev

### Frontend

cd client
npm install
npm run dev


## Environment Variables

Create a .env file in the backend:

PORT=5000
JWT_SECRET=your_jwt_secret
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=your_database


## Project Status

Authentication             - Completed
Admin Module               - Completed
Tenant Management          - Completed
Tenant Dashboard           - Completed
Product Management         - Completed
Customer Management        - Completed
Order Management           - Completed
Customer Module            - Completed
My Orders                  - Completed
Role-Based Access          - Completed
MySQL Integration          - Completed
REST APIs                  - Completed

Overall Project Status: COMPLETED


## Developer

Yashvir Singh Parihar

Branch: yashvir-work

This branch contains the complete development work for the Multi-Tenant SaaS Management System.
