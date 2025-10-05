import { body, param } from "express-validator";
import UserModel from "../../models/user.model.js";
import ArticleModel from "../../models/article.model.js";

// Validaciones base reutilizables
const titleValidation = body("title")
  .isLength({ min: 3, max: 200 })
  .withMessage("Title debe tener entre 3 y 200 caracteres")
  .trim() // Eliminar espacios al inicio y final
  .escape(); // Escapar caracteres especiales

const contentValidation = body("content")
  .isLength({ min: 50 })
  .withMessage("Content debe tener mínimo 50 caracteres")
  .trim();

const excerptValidation = body("excerpt")
  .optional()
  .isLength({ max: 500 })
  .withMessage("Excerpt debe tener máximo 500 caracteres")
  .trim();

const statusValidation = body("status")
  .optional()
  .isIn(["published", "archived"])
  .withMessage('Status debe ser "published" o "archived"');

// Validación de autor
const authorValidation = body("author_id")
  .optional()
  .isInt({ min: 1 })
  .withMessage("Author ID debe ser un número válido")
  .custom(async (value, { req }) => {
    // Verificar si el usuario existe
    const user = await UserModel.findByPk(value);
    if (!user) {
      throw new Error("El autor especificado no existe");
    }

    // Si no es admin, solo puede usar su propio ID
    if (req.user?.role !== "admin" && parseInt(value) !== req.user?.id) {
      throw new Error("Solo puedes crear artículos con tu propio ID");
    }
    return true;
  });

// Validación para crear artículo
export const createArticleValidation = [
  body("title").notEmpty().withMessage("Title es obligatorio"),
  body("content").notEmpty().withMessage("Content es obligatorio"),
  titleValidation,
  contentValidation,
  excerptValidation,
  statusValidation,
  authorValidation,
];

// Validación para actualizar artículo
export const updateArticleValidation = [
  titleValidation.optional(),
  contentValidation.optional(),
  excerptValidation,
  statusValidation,
  // No permitir cambiar el autor
  body("author_id")
    .not()
    .exists()
    .withMessage("No se puede cambiar el autor del artículo"),
];

// Validación para eliminar artículo
export const deleteArticleValidation = [
  param("id")
    .notEmpty()
    .withMessage("El ID es requerido")
    .isInt()
    .withMessage("El ID debe ser un número")
    .custom(async (value, { req }) => {
      const article = await ArticleModel.findByPk(value);

      if (!article) {
        throw new Error("Artículo no encontrado");
      }

      // Solo el autor o admin pueden eliminar
      if (req.user?.role !== "admin" && article.author_id !== req.user?.id) {
        throw new Error("No tienes permiso para eliminar este artículo");
      }

      return true;
    }),
];
