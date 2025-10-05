import { Router } from "express";
import {
  deleteUser,
  getUserById,
  getUsers,
  updateUser,
} from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { adminMiddleware } from "../middlewares/adminMiddleware.js";
import {
  deleteUserValidation,
  updateUserValidation,
} from "../middlewares/validations/user.validation.js";
import applyValidations from "../middlewares/catch.validations.js";

const userRouter = Router();
userRouter.get("/users", authMiddleware, adminMiddleware, getUsers);
userRouter.get("/users/:id", authMiddleware, adminMiddleware, getUserById);
userRouter.put(
  "/users/:id",
  authMiddleware,
  adminMiddleware,
  updateUserValidation,
  applyValidations,
  updateUser
);
userRouter.delete(
  "/users/:id",
  authMiddleware,
  adminMiddleware,
  deleteUserValidation,
  applyValidations,
  deleteUser
);
export default userRouter;
