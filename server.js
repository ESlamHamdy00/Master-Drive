const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Booking = require("./Front end and Back end/models/Booking.js");
const Teachers = require("./Front end and Back end/models/teachers.js");
dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
const uri = process.env.MONGODB_URI;
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
// MongoDB Connection
mongoose.connect("mongodb://admin:admin@ac-fg1vswi-shard-00-00.lsoomrr.mongodb.net:27017,ac-fg1vswi-shard-00-01.lsoomrr.mongodb.net:27017,ac-fg1vswi-shard-00-02.lsoomrr.mongodb.net:27017/?ssl=true&replicaSet=atlas-ek8ar1-shard-0&authSource=admin&appName=Cluster0")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));
// =========================
// Teachers API
// =========================
// GET all teachers
app.get("/api/teachers", async (req, res) => {
try {
const teachers = await Teachers.find({});
res.json(teachers);
} catch (error) {
res.status(500).json({ error: error.message });
}
});
// GET single teacher
app.get("/api/teachers/:id", async (req, res) => {
try {
const teacher = await Teachers.findById(req.params.id);
res.json(teacher);
1
} catch (error) {
res.status(500).json({ error: error.message });
}
});
// CREATE teacher
app.post("/api/teachers", async (req, res) => {
try {
const teacher = await Teachers.create(req.body);
res.json(teacher);
} catch (error) {
res.status(500).json({ error: error.message });
}
});
// UPDATE teacher
app.put("/api/teachers/:id", async (req, res) => {
try {
const teacher = await Teachers.findByIdAndUpdate(
req.params.id,
req.body,
{ new: true }
);
res.json(teacher);
} catch (error) {
res.status(500).json({ error: error.message });
}
});
// DELETE teacher
app.delete("/api/teachers/:id", async (req, res) => {
try {
const teacher = await Teachers.findByIdAndDelete(req.params.id);
res.json(teacher);
} catch (error) {
res.status(500).json({ error: error.message });
}
});
// =========================
// Bookings API
// =========================
// GET all bookings
app.get("/api/bookings", async (req, res) => {
try {
const bookings = await Booking.find({}).sort({ createdAt: -1 });
res.json(bookings);
} catch (error) {
res.status(500).json({ error: error.message });
2
}
});
// GET single booking
app.get("/api/bookings/:id", async (req, res) => {
try {
const booking = await Booking.findById(req.params.id);
res.json(booking);
} catch (error) {
res.status(500).json({ error: error.message });
}
});
// CREATE booking
app.post("/api/bookings", async (req, res) => {
try {
const newBooking = await Booking.create(req.body);
res.json({
message: "Booking created successfully",
booking: newBooking,
});
} catch (error) {
res.status(500).json({ error: error.message });
}
});
// UPDATE booking
app.put("/api/bookings/:id", async (req, res) => {
try {
const booking = await Booking.findByIdAndUpdate(
req.params.id,
req.body,
{ new: true }
);
res.json(booking);
} catch (error) {
res.status(500).json({ error: error.message });
}
});
// DELETE booking
app.delete("/api/bookings/:id", async (req, res) => {
try {
const booking = await Booking.findByIdAndDelete(req.params.id);
res.json(booking);
} catch (error) {
res.status(500).json({ error: error.message });
}
});
3
// Start Server
app.listen(port, () => {
console.log(`Server running on http://localhost:${port}`);
});