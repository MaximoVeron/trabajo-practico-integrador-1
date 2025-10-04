import { Router } from "express";
import {
  getProfile,
  login,
  logout,
  register,
  updateProfile,
} from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const authRoutes = Router();
authRoutes.post("/register", register);
authRoutes.post("/login", login);
authRoutes.get("/profile", authMiddleware, getProfile);
authRoutes.put("/profile", authMiddleware, updateProfile);
authRoutes.post("/logout", logout);
export default authRoutes;
