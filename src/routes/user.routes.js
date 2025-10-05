import { Router } from "express";
import {
  deleteUser,
  getUserById,
  getUsers,
  updateUser,
} from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { adminMiddleware } from "../middlewares/adminMiddleware.js";

const userRouter = Router();
userRouter.get("/users", authMiddleware, adminMiddleware, getUsers);
userRouter.get("/users/:id", authMiddleware, adminMiddleware, getUserById);
userRouter.put("/users/:id", authMiddleware, adminMiddleware, updateUser);
userRouter.delete("/users/:id", authMiddleware, adminMiddleware, deleteUser);
export default userRouter;
