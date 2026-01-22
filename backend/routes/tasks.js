const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// JSON file to store tasks
const tasksFile = path.join(__dirname, 'tasks.json');

// Helper function to read tasks
function readTasks() {
    try {
        const data = fs.readFileSync(tasksFile, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
}

// Helper function to write tasks
function writeTasks(tasks) {
    fs.writeFileSync(tasksFile, JSON.stringify(tasks, null, 2));
}

// GET all tasks
router.get('/', (req, res) => {
    const tasks = readTasks();
    res.json(tasks);
});

// POST a new task
router.post('/', (req, res) => {
    const tasks = readTasks();
    const task = { id: tasks.length + 1, ...req.body };
    tasks.push(task);
    writeTasks(tasks);
    res.status(201).json(task);
});

module.exports = router;

