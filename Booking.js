const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  lessonDate: { type: String, required: true },
  timeSlot: { type: String, required: true },
  teacherId: { type: Number, required: true },
  teacherName: { type: String, required: true },
  school: { type: String, required: true },
  carId: { type: Number },
  carName: { type: String },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Booking", bookingSchema);