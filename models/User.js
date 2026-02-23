const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  avatar: {
    type: String,
    default: "https://i.pravatar.cc/150"
  }
});

module.exports = mongoose.model("User", userSchema);