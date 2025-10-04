import { verifyToken } from "../helpers/jwb.js";

export const authMiddleware = (req, res, next) => {
  try {
    // Obtener token de la cookie
    const token = req.cookies["token"];
    if (!token) {
      return res.status(401).json({ message: "No autenticado" });
    }
    // Verificar y decodificar token
    const decoded = verifyToken(token);
    // Almacenar datos del usuario
    req.user = decoded;
    console.log("llego a auth middleware");
    next();
  } catch (error) {
    console.log("aca el error");
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};
