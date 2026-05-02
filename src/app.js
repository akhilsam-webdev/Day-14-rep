const express = require("express"); // importing express framework
const authRouter = require("./routes/auth.route"); // importing auth routes
const cookieParser = require("cookie-parser"); // middleware to parse cookies from request

const app = express(); // creating express app instance

app.use(express.json()); // middleware to parse incoming JSON request bodies
app.use(cookieParser()); // middleware to read cookies from client requests

app.use("/api/auth", authRouter);
// mounting auth routes under /api/auth
// example: /api/auth/register, /api/auth/login

module.exports = app; // exporting app to use in server file (like index.js / server.js)
