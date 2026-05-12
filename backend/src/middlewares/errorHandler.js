// backend/src/middlewares/errorHandler.js
// Un solo lugar para manejar todos los errores → código más limpio

const errorHandler = (err, req, res, next) => {
  console.error(`[Error] ${err.message}`);

  // Prisma lanza este error cuando el registro no existe en operaciones de escritura
  if (err.code === 'P2025') {
    return res.status(404).json({ success: false, message: 'Registro no encontrado' });
  }

  res.status(500).json({
    success: false,
    message: 'Error interno del servidor'
    // Nunca expongas err.message en producción → puede filtrar info sensible
  });
};

module.exports = { errorHandler };