const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, "tasks.json");

/* ---------- Helpers ---------- */
function readTasks() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([]));
  }

  const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));

  // 🔧 AUTO-FIX OLD TASKS
  return data.map(task => ({
    id: task.id || uuidv4(),
    title: task.title,
    completed: task.completed ?? false,
    createdAt: task.createdAt || new Date().toISOString(),
    updatedAt: task.updatedAt || new Date().toISOString()
  }));
}

function writeTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}

/* ---------- Routes ---------- */

// Get all tasks
app.get("/api/tasks", (req, res) => {
  const tasks = readTasks();
  writeTasks(tasks); // persist fixes
  res.json(tasks);
});

// Add task
app.post("/api/tasks", (req, res) => {
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Title required" });
  }

  const tasks = readTasks();

  const newTask = {
    id: uuidv4(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json(newTask);
});

// Edit task
app.put("/api/tasks/:id", (req, res) => {
  const { id } = req.params;
  const { title } = req.body;

  const tasks = readTasks();
  const task = tasks.find(t => t.id === id);

  if (!task) return res.status(404).json({ error: "Task not found" });

  task.title = title;
  task.updatedAt = new Date().toISOString();

  writeTasks(tasks);
  res.json(task);
});

// Delete task
app.delete("/api/tasks/:id", (req, res) => {
  const tasks = readTasks().filter(t => t.id !== req.params.id);
  writeTasks(tasks);
  res.json({ message: "Deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
