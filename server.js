require("dotenv").config(); // loading environment variables from .env file

const app = require("./src/app"); // importing express app
const connectToDb = require("./src/config/database"); // importing DB connection function

connectToDb(); // calling function to connect to MongoDB

app.listen(3000, () => {
  console.log("server is running on port 3000"); // server start confirmation
});
