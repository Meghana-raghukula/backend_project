# 💰 Finance Data Processing & Access Control Backend

## 🚀 Overview

This project is a backend system for a finance dashboard that allows users to manage financial records and access insights based on role-based permissions.

It demonstrates backend architecture, API design, data modeling, and access control.

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB
* JWT Authentication

---

## 🔐 Features

### 👤 User & Role Management

* Register & login users
* Roles: Admin, Analyst, Viewer
* Role-based access control

### 💰 Financial Records

* Create, update, delete records
* Fields: amount, type, category, date, note
* Filtering (type, category, date)
* Search support
* Pagination

### 📊 Dashboard APIs

* Total income & expenses
* Net balance
* Category-wise breakdown
* Monthly trends
* Recent transactions

### 🛡️ Security

* JWT-based authentication
* Protected routes
* Role-based authorization

---

## 🌐 Live API

👉 https://YOUR-RENDER-LINK.onrender.com

---

## 📡 API Endpoints

### Auth

* POST `/api/auth/register`
* POST `/api/auth/login`

### Records

* GET `/api/records`
* POST `/api/records`
* PUT `/api/records/:id`
* DELETE `/api/records/:id`

### Dashboard

* GET `/api/dashboard`

---

## 🧪 Example Usage

### Filter Records

GET `/api/records?type=income&page=1&limit=5`

### Search Records

GET `/api/records?search=salary`

---

## ⚙️ Setup Instructions

```bash
git clone https://github.com/YOUR_USERNAME/finance-backend.git
cd finance-backend
npm install
npm run dev
```

---

## 🔑 Environment Variables

```
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret
```

---

## 🧠 Design Decisions

* Used MongoDB for flexible schema
* Implemented role-based middleware for access control
* Used aggregation pipelines for dashboard analytics
* Focused on clean and maintainable structure

---

## ✨ Optional Frontend

A simple React dashboard with charts was also implemented for visualization (optional enhancement).

---

## 🎯 Conclusion

This project demonstrates backend engineering skills including API design, authentication, data processing, and access control.

---
