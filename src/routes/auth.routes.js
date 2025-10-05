import { Router } from "express";
import {
  getProfile,
  login,
  logout,
  register,
  updateProfile,
} from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { createUserValidation } from "../middlewares/validations/user.validation.js";
import applyValidations from "../middlewares/catch.validations.js";

const authRouter = Router();
authRouter.post("/register", createUserValidation, applyValidations, register);
authRouter.post("/login", login);
authRouter.get("/profile", authMiddleware, getProfile);
authRouter.put("/profile", authMiddleware, updateProfile);
authRouter.post("/logout", logout);
export default authRouter;
