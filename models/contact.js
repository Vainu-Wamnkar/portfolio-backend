// ...existing code...
const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, "Invalid email address"]
  },
  message: {
    type: String,
    required: true,
    trim: true
  }
}, { timestamps: true });

// change model name to avoid hyphen
module.exports = mongoose.model("ContactQuery", contactSchema);
