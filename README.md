# 🌍 Traveloop



### ✈️ Modern Travel Planning & Collaboration Platform

# 📌 Table of Contents

- [📖 About](#-about)
- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [📂 Project Structure](#-project-structure)
- [⚙️ Getting Started](#️-getting-started)
- [🔑 Environment Variables](#-environment-variables)
- [🚀 Running the Project](#-running-the-project)
- [📚 API Documentation](#-api-documentation)
- [📸 Screenshots](#-screenshots)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

# 📖 About

**Traveloop** is a full-stack travel planning web application designed to simplify trip management and collaboration.

Users can:

- 🌍 Create and manage trips
- 🧳 Organize travel activities
- 📝 Maintain checklists and notes
- 🏙️ Explore city information
- 👥 Collaborate with friends

The project is built using a modern tech stack:

- **Frontend:** React + TypeScript + Vite
- **Backend:** Node.js + Express.js
- **Database:** MongoDB

---

# ✨ Features

## 🔐 Authentication
- User Signup & Login
- Secure Authentication System

## ✈️ Trip Management
- Create Trips
- Update & Delete Trips
- Add Destinations & Stops

## 📝 Activity Planning
- Add Activities
- Travel Notes
- Checklist Management

## 🌆 City Explorer
- Explore city information
- Discover attractions & destinations

## 🎨 Modern UI
- Responsive Design
- Interactive Components
- Mobile Friendly Interface

---

# 🛠️ Tech Stack

| Category | Technologies |
|----------|--------------|
| **Frontend** | React, TypeScript, Vite |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB |
| **API Docs** | Swagger / OpenAPI |
| **Styling** | CSS, Custom UI Components |
| **Version Control** | Git & GitHub |

---

# 📂 Project Structure

```bash
Traveloop/
│
├── backend/                     # Express Backend
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── ...
│   │
│   ├── docs/                    # Swagger API Docs
│   ├── Dockerfile
│   └── docker-compose.yml
│
├── src/                         # Frontend (React + Vite)
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── routes/
│   └── ...
│
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

# ⚙️ Getting Started

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/rishabh3883/Traveloop.git
```

## 2️⃣ Move to Project Folder

```bash
cd Traveloop
```

---

# 🔑 Environment Variables

Create a `.env` file inside the `backend` folder and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

# 🚀 Running the Project

## 🔧 Backend Setup

Move to backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Start backend server:

```bash
npm run dev
```

---

## 💻 Frontend Setup

Open a new terminal and run:

```bash
cd src
```

Install dependencies:

```bash
npm install
```

Run frontend server:

```bash
npm run dev
```

---

# 🌐 Access the Application

| Service | URL |
|---------|-----|
| Frontend | http://localhost:8080 |
| Backend API | http://localhost:5000 |

---

# 📚 API Documentation

Swagger API documentation is available inside:

```bash
/backend/docs
```

Run the backend server and access Swagger docs from the browser.

---

# 📸 Screenshots

## 🏠 Home Page

```md
Add Screenshot Here
```

## ✈️ Trip Dashboard

```md
Add Screenshot Here
```

## 📱 Mobile Responsive View

```md
Add Screenshot Here
```

---

# 🤝 Contributing

Contributions are welcome!

### Steps to Contribute

1. Fork the repository

2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Added new feature"
```

4. Push to GitHub

```bash
git push origin feature-name
```

5. Open a Pull Request

---

# 📄 License

This project is licensed under the **MIT License**.

---

<div align="center">

### ⭐ If you like this project, don't forget to star the repository!

Made with ❤️ by **Rishabh**

</div>
