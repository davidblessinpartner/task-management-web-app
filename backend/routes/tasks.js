const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// JSON file to store tasks
const tasksFile = path.join(__dirname, 'tasks.json');

// Read tasks
function readTasks() {
    try {
        const data = fs.readFileSync(tasksFile, 'utf8');
        return JSON.parse(data);
    } catch {
        return [];
    }
}

// Write tasks
function writeTasks(tasks) {
    fs.writeFileSync(tasksFile, JSON.stringify(tasks, null, 2));
}

// GET all tasks
router.get('/', (req, res) => {
    res.json(readTasks());
});

// POST new task
router.post('/', (req, res) => {
    const tasks = readTasks();

    const newTask = {
        id: Date.now(), // 🔥 unique id (VERY important)
        title: req.body.title,
        description: req.body.description || "",
        priority: req.body.priority || "Low"
    };

    tasks.push(newTask);
    writeTasks(tasks);

    res.status(201).json(newTask);
});

// PUT edit task ✅
router.put('/:id', (req, res) => {
    const tasks = readTasks();
    const taskId = Number(req.params.id);

    const index = tasks.findIndex(t => t.id === taskId);
    if (index === -1) {
        return res.status(404).json({ message: "Task not found" });
    }

    // Update ONLY what was sent
    tasks[index] = {
        ...tasks[index],
        ...req.body
    };

    writeTasks(tasks);
    res.json(tasks[index]);
});

// DELETE task ✅
router.delete('/:id', (req, res) => {
    const tasks = readTasks();
    const taskId = Number(req.params.id);

    const filteredTasks = tasks.filter(t => t.id !== taskId);
    writeTasks(filteredTasks);

    res.json({ message: "Task deleted" });
});

module.exports = router;
