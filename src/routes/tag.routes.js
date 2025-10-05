import { Router } from "express";
import {
  createTag,
  deleteTag,
  getTagById,
  getTags,
  updateTag,
} from "../controllers/tag.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { adminMiddleware } from "../middlewares/adminMiddleware";

const tagRouter = Router();
tagRouter.post("/tags", authMiddleware, adminMiddleware, createTag);
tagRouter.get("/tags", authMiddleware, getTags);
tagRouter.get("/tags/:id", authMiddleware, adminMiddleware, getTagById);
tagRouter.put("/tags/:id", authMiddleware, adminMiddleware, updateTag);
tagRouter.delete("/tags/:id", authMiddleware, adminMiddleware, deleteTag);
export default tagRouter;
