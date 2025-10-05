import { Router } from "express";
import {
  createArticle,
  deleteArticle,
  getArticleById,
  getArticles,
  updateArticle,
  userArticles,
} from "../controllers/articles.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import {
  createArticleValidation,
  deleteArticleValidation,
  updateArticleValidation,
} from "../middlewares/validations/article.validation.js";
import applyValidations from "../middlewares/catch.validations.js";

const articleRouter = Router();
articleRouter.post(
  "/articles",
  authMiddleware,
  createArticleValidation,
  applyValidations,
  createArticle
);
articleRouter.get("/articles", authMiddleware, getArticles);
articleRouter.get("/articles/:id", authMiddleware, getArticleById);
articleRouter.get("/articles/user", authMiddleware, userArticles);
articleRouter.put(
  "/articles/:id",
  authMiddleware,
  updateArticleValidation,
  applyValidations,
  updateArticle
);
articleRouter.delete(
  "/articles/:id",
  authMiddleware,
  deleteArticleValidation,
  applyValidations,
  deleteArticle
);
export default articleRouter;
