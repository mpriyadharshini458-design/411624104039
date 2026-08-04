const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express()

app.use(cors());
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/noteDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Schema
const taskSchema = new mongoose.Schema({
  task: {
    type: String,
    required: true
  }
});

const Task = mongoose.model("Task", taskSchema);

// CREATE
app.post("/tasks", async (req, res) => {
  const newTask = new Task({
    task: req.body.task
  });

  await newTask.save();

  res.json(newTask);
});

// READ
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();

  res.json(tasks);
});

// UPDATE
app.put("/tasks/:id", async (req, res) => {
  const updatedTask = await Task.findByIdAndUpdate(
    req.params.id,
    { task: req.body.task },
    { new: true }
  );

  res.json(updatedTask);
});

// DELETE
app.delete("/tasks/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);

  res.json({
    message: "Task Deleted"
  });
});

app.listen(3000, () => {
  console.log("Server Running on http://localhost:3000");
});