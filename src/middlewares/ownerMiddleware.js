// ownerMiddleware: Verificar que el usuario sea propietario del recurso.
const ownerMiddleware = (req, res, next) => {
  // Verificar que req.user existe
  if (!req.user) {
    return res.status(401).json({
      message: "No autenticado",
      error: "Token requerido",
    });
  }

  // Convertir a números para comparación segura
  const userId = parseInt(req.user.id);
  const resourceId = parseInt(req.params.id);

  if (userId !== resourceId) {
    return res.status(403).json({
      message: "Acceso denegado",
      error: "Solo puedes acceder a tus propios recursos",
    });
  }

  next();
};

export default ownerMiddleware;
