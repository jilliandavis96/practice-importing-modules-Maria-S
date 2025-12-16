// app.js

const taskManager = require('./taskManager');
const fileHandler = require('./fileHandler');
const path = require('path');

// Define file path
const filePath = path.join(__dirname, 'tasks.json');

// Load existing tasks
let tasks = fileHandler.loadTasks(filePath);
console.log('Loaded tasks from file.');

// Add new tasks
taskManager.addTask(tasks, 'Buy groceries');
taskManager.addTask(tasks, 'Finish coding assignment');
taskManager.addTask(tasks, 'Walk the dog');

// List all tasks
taskManager.listTasks(tasks);

// Save tasks to file
fileHandler.saveTasks(filePath, tasks);