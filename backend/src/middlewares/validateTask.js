// backend/src/middlewares/validateTask.js
// Validar antes de tocar la base de datos ahorra recursos y mejora la seguridad

const validateTask = (req, res, next) => {
  const { title } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'El título es obligatorio'
    });
  }

  if (title.length > 100) {
    return res.status(400).json({
      success: false,
      message: 'El título no puede superar los 100 caracteres'
    });
  }

  next(); // Todo correcto → continúa al controlador
};

module.exports = { validateTask };