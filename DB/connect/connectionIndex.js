const Dotenv = require("dotenv");
const mongoose = require("mongoose");
Dotenv.config()


function mongoConnect (){mongoose.connect(
    process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully!"))
  .catch((err) => console.error(err));}

module.exports = mongoConnect