const mongoose = require("mongoose"); // importing mongoose to connect with MongoDB

// function to establish database connection
function connectToDb() {
  mongoose
    .connect(process.env.MONGO_URI) // connecting using connection string from environment variables
    .then(() => {
      console.log("connected to mongo db"); // success message on successful connection
    })
    .catch((err) => {
      console.log("error connecting to mongo db:", err); // handling connection errors
    });
}

module.exports = connectToDb; // exporting function to use in server file
