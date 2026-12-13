
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

// Middleware
app.use(express.json());
app.use(express.static(__dirname));

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/StudentDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    address: String,
    phone_no: String,
    marks: Number
});

// Student Model
const Student = mongoose.model("Student", studentSchema);

// READ - Get all students
app.get("/students", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// CREATE - Add student
app.post("/students", async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.json({ message: "Student added successfully" });
});

// UPDATE - Update student
app.put("/students/:id", async (req, res) => {
    await Student.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Student updated successfully" });
});

// DELETE - Delete student
app.delete("/students/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted successfully" });
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
