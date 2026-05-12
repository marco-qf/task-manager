// backend/src/controllers/task.controller.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// READ ALL — GET /api/tasks
const getAllTasks = async (req, res, next) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: 'desc' }  // Las más recientes primero
    });
    res.json({ success: true, data: tasks });
  } catch (error) {
    next(error);  // Pasa el error al middleware centralizado
  }
};

// READ ONE — GET /api/tasks/:id
const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await prisma.task.findUnique({
      where: { id: parseInt(id) }
    });

    if (!task) {
      // 404 semántico: el recurso no existe
      return res.status(404).json({ success: false, message: 'Tarea no encontrada' });
    }

    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

// CREATE — POST /api/tasks
const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority } = req.body;

    const newTask = await prisma.task.create({
      data: { title, description, status, priority }
    });

    res.status(201).json({ success: true, data: newTask }); // 201 = Created
  } catch (error) {
    next(error);
  }
};

// UPDATE — PUT /api/tasks/:id
const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, status, priority } = req.body;

    // Verificar que existe antes de actualizar
    const exists = await prisma.task.findUnique({ where: { id: parseInt(id) } });
    if (!exists) {
      return res.status(404).json({ success: false, message: 'Tarea no encontrada' });
    }

    const updatedTask = await prisma.task.update({
      where: { id: parseInt(id) },
      data: { title, description, status, priority }
    });

    res.json({ success: true, data: updatedTask });
  } catch (error) {
    next(error);
  }
};

// DELETE — DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    const exists = await prisma.task.findUnique({ where: { id: parseInt(id) } });
    if (!exists) {
      return res.status(404).json({ success: false, message: 'Tarea no encontrada' });
    }

    await prisma.task.delete({ where: { id: parseInt(id) } });

    // 200 con mensaje claro, sin devolver datos del registro eliminado
    res.json({ success: true, message: 'Tarea eliminada correctamente' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };