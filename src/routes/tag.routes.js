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
import {
  createTagValidation,
  deleteTagValidation,
  updateTagValidation,
} from "../middlewares/validations/tag.validation";
import applyValidations from "../middlewares/catch.validations";

const tagRouter = Router();
tagRouter.post(
  "/tags",
  authMiddleware,
  adminMiddleware,
  createTagValidation,
  applyValidations,
  createTag
);
tagRouter.get("/tags", authMiddleware, getTags);
tagRouter.get("/tags/:id", authMiddleware, adminMiddleware, getTagById);
tagRouter.put(
  "/tags/:id",
  authMiddleware,
  adminMiddleware,
  updateTagValidation,
  applyValidations,
  updateTag
);
tagRouter.delete(
  "/tags/:id",
  authMiddleware,
  adminMiddleware,
  deleteTagValidation,
  applyValidations,
  deleteTag
);
export default tagRouter;
