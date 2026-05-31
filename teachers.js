const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  school: { type: String, required: true },
  experience: { type: String },
  specialties: { type: String },
  car: {
    name: String,
    model: String,
    transmission: String
  }
});

module.exports = mongoose.model("Teacher", teacherSchema);