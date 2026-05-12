// backend/src/app.js
const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/task.routes');
const { errorHandler } = require('./middlewares/errorHandler');

const app = express();

// Middlewares globales
app.use(cors());                    // Permite peticiones desde el frontend
app.use(express.json());            // Parsea el body de las peticiones como JSON

// Rutas
app.use('/api/tasks', taskRoutes);  // Todas las rutas de tareas bajo /api/tasks

// Middleware de errores (siempre al final)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});