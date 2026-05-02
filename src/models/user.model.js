const mongoose = require("mongoose"); // importing mongoose for MongoDB interaction

// defining schema (structure of user document)
const userSchema = new mongoose.Schema({
  name: String, // user's name

  email: {
    type: String, // email field type
    unique: [true, "email address already exists..."], // ensures no duplicate emails
  },

  password: String, // stores hashed password
});

// creating model from schema (collection name: "users")
const userModel = mongoose.model("users", userSchema);

// exporting model to use in routes/controllers
module.exports = userModel;
