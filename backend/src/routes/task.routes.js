// backend/src/routes/task.routes.js
const express = require('express');
const router = express.Router();
const taskController = require('../controllers/task.controller');
const { validateTask } = require('../middlewares/validateTask');

// Convención REST: el verbo HTTP define la acción, no la URL
router.get('/',        taskController.getAllTasks);    // READ ALL
router.get('/:id',     taskController.getTaskById);   // READ ONE
router.post('/',       validateTask, taskController.createTask);    // CREATE
router.put('/:id',     validateTask, taskController.updateTask);    // UPDATE
router.delete('/:id',  taskController.deleteTask);    // DELETE

module.exports = router;