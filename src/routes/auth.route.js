const express = require("express"); // importing express framework
const userModel = require("../models/user.model"); // importing user model (MongoDB schema)
const bcrypt = require("bcrypt"); // for hashing passwords securely
const jwt = require("jsonwebtoken"); // for generating authentication tokens

const authRouter = express.Router(); // creating router instance

// ================= REGISTER ROUTE =================
authRouter.post("/register", async (req, res) => {
  const { name, email, password } = req.body; // extracting user input from request body

  const isUser = await userModel.findOne({ email }); // checking if user already exists with same email
  if (isUser) {
    return res.status(409).json({
      msg: "email address already used", // conflict if email exists
    });
  }

  const hash = await bcrypt.hash(password, 10); // hashing password with salt rounds = 10

  const user = await userModel.create({
    name,
    email,
    password: hash, // storing hashed password instead of plain text
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET); // creating JWT token with user id

  res.cookie("token", token); // storing token in cookies

  res.status(201).json({
    msg: "user created successfully",
    user, // sending created user data
  });
});

// ================= LOGIN ROUTE =================
authRouter.post("/login", async (req, res) => {
  const { email, password } = req.body; // extracting login credentials

  const user = await userModel.findOne({ email }); // finding user by email
  if (!user) {
    return res.status(401).json({
      msg: "invalid email", // user not found
    });
  }

  const correctPassword = await bcrypt.compare(password, user.password); // comparing entered password with hashed password
  if (!correctPassword) {
    return res.status(401).json({
      msg: "invalid password", // password mismatch
    });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET); // generating JWT token

  res.cookie("token", token); // saving token in cookies

  res.status(200).json({
    msg: "user logged in successfully",
    user, // sending logged-in user data
  });
});

// ================= GET CURRENT USER =================
authRouter.get("/get-me", async (req, res) => {
  const token = req.cookies.token; // getting token from cookies

  const decoded = jwt.verify(token, process.env.JWT_SECRET); // verifying token and decoding payload
  const user = await userModel.findById(decoded.id); // fetching user using id from token

  res.status(200).json({
    msg: "user",
    user, // sending current logged-in user data
  });
});

module.exports = authRouter; // exporting router to use in main server
