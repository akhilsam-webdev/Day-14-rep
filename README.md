# 🚀 Auth API (Node.js + Express + MongoDB)

This is a simple authentication backend built using **Node.js**, **Express**, and **MongoDB**. It supports user registration, login, and fetching the currently logged-in user using JWT authentication and cookies.

---

## 📂 Project Structure

```
.
├── src
│   ├── config
│   │   └── database.js        # MongoDB connection
│   ├── models
│   │   └── user.model.js      # User schema
│   ├── routes
│   │   └── auth.route.js      # Auth routes (register, login, get-me)
│   └── app.js                 # Express app setup
├── .env                       # Environment variables
├── server.js                  # Entry point
└── package.json
```

---

## ⚙️ Tech Stack

* Node.js
* Express.js
* MongoDB + Mongoose
* JWT (JSON Web Token)
* bcrypt (Password hashing)
* cookie-parser
* dotenv

---

## 🔐 Features

* User Registration (hashed password)
* User Login (JWT-based auth)
* Store JWT in cookies
* Get current logged-in user (`/get-me`)
* MongoDB integration

---

## 🧪 API Endpoints

### 🔹 Register User

**POST** `/api/auth/register`

**Body:**

```json
{
  "name": "Akhil",
  "email": "akhil@example.com",
  "password": "123456"
}
```

---

### 🔹 Login User

**POST** `/api/auth/login`

**Body:**

```json
{
  "email": "akhil@example.com",
  "password": "123456"
}
```

---

### 🔹 Get Current User

**GET** `/api/auth/get-me`

* Requires cookie with JWT token

---

## 🔑 Environment Variables

Create a `.env` file in the root:

```
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

## 🛠️ Installation & Setup

```bash
# clone repo
git clone <your-repo-url>

# go inside project
cd <project-folder>

# install dependencies
npm install

# run server
node server.js
```

---

## ▶️ Run in Development (optional)

```bash
npm run dev
```

*(if using nodemon)*

---

## 📌 Notes

* Passwords are securely hashed using bcrypt.
* JWT token is stored in cookies for authentication.
* Make sure MongoDB is running or use MongoDB Atlas.

---

## 📬 Future Improvements

* Add logout functionality
* Add refresh tokens
* Add validation (Joi / Zod)
* Add role-based authorization
* Secure cookies (httpOnly, secure flags)

---

## 👨‍💻 Author

Akhil Sambasivan

---
