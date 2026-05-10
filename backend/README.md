# Traveloop Backend

Production-ready backend for a modern AI-powered travel planning web application.

## 🚀 Overview
Traveloop is a personalized travel planning platform where users can construct multi-city itineraries, estimate budgets, save notes, search for activities, and share trips. This API drives the system with robust data models, authentication, security features, and RESTful routing.

## 🛠️ Tech Stack
- **Node.js & Express.js**
- **MongoDB & Mongoose**
- **Authentication**: JWT, bcryptjs
- **Security**: Helmet, CORS, Express Rate Limit, Mongo Sanitize, XSS Clean
- **File Uploads**: Multer, Cloudinary
- **Validation**: Joi
- **Emails**: Nodemailer

## 🗂️ Folder Structure
```
backend/
 ├── src/
 │   ├── config/ (DB, Cloudinary)
 │   ├── controllers/
 │   ├── middleware/ (Auth, Error, Validate, Upload)
 │   ├── models/
 │   ├── routes/
 │   ├── services/ (Email)
 │   ├── utils/
 │   ├── app.js
 │   └── server.js
 ├── docs/
 ├── Dockerfile
 ├── docker-compose.yml
 ├── package.json
 └── .env
```

## ⚙️ Installation & Setup

1. **Clone and Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Environment Variables**
   Duplicate `.env.example` or create `.env` and fill the variables as per the `PORT`, `MONGO_URI`, `JWT_SECRET`, etc.

3. **Run the Server**
   ```bash
   npm run dev
   ```

## 🔐 Security Features
- **Helmet**: Secures HTTP headers.
- **XSS Protection**: Sanitizes user inputs to prevent cross-site scripting.
- **Mongo Sanitization**: Prevents NoSQL Code Injection.
- **Rate Limiting**: Protects brute limit to 100 requests / 15 minutes.
- **CORS**: Allows specified domains to consume the APIs.

## 📖 API Documentation
Swagger is integrated based on `docs/swagger.yaml`. 
- Base URL: `http://localhost:5000/api/v1`
- Includes routes like `/auth/signup`, `/auth/login`, `/trips`, `/users/updateMe`, `/cities`

## 🐳 Docker Deployment
You can use docker-compose to run the stack (MongoDB + Node):
```bash
docker-compose up --build
```
