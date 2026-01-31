export const errorHandler = (err, req, res, next) => {
  console.error('Error capturado:', {
    mensaje: err.message,
    código: err.code || 'SIN_CÓDIGO',
    timestamp: new Date().toISOString(),
    ruta: req.originalUrl,
    método: req.method
  });

  // Error de validación
  if (err.name === 'ValidationError') {
    return res.status(400).json({ 
      error: 'Error de validación', 
      details: err.message 
    });
  }

  // Error de autenticación
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ 
      error: 'Token inválido',
      details: err.message 
    });
  }

  // Error de token expirado
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ 
      error: 'Token expirado',
      details: 'Por favor inicia sesión de nuevo' 
    });
  }

  // Error de conexión a BD
  if (err.code === 'ECONNREFUSED') {
    return res.status(503).json({ 
      error: 'Error de conexión a la base de datos',
      details: 'El servidor no pudo conectarse a la base de datos' 
    });
  }

  // Error genérico del servidor
  res.status(err.statusCode || 500).json({
    error: err.message || 'Error interno del servidor',
    details: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};
