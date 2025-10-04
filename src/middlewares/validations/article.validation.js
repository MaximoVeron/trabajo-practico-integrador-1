import { body } from "express-validator";

export const articleValidation = [
  body("title")
    .notEmpty()
    .withMessage("Title es obligatorio")
    .isLength({ min: 3, max: 200 })
    .withMessage("Title debe tener entre 3 y 200 caracteres"),

  body("content")
    .notEmpty()
    .withMessage("Content es obligatorio")
    .isLength({ min: 50 })
    .withMessage("Content debe tener mínimo 50 caracteres"),

  body("excerpt")
    .optional()
    .isLength({ max: 500 })
    .withMessage("Excerpt debe tener máximo 500 caracteres"),

  body("status")
    .optional()
    .isIn(["published", "archived"])
    .withMessage('Status debe ser "published" o "archived"'),

  // User_id: debe existir y coincidir con usuario autenticado (excepto admin)
  body("user_id")
    .optional()
    .isInt({ min: 1 })
    .withMessage("User ID debe ser un número válido")
    .custom((value, { req }) => {
      // Si el usuario no es admin, user_id debe coincidir con su ID
      if (
        req.user?.role !== "admin" &&
        value &&
        parseInt(value) !== req.user?.id
      ) {
        throw new Error("Solo puedes crear artículos con tu propio user_id");
      }
      return true;
    }),
];

// Validaciones para actualizar Article (campos opcionales)
export const articleUpdateValidation = [
  body("title")
    .optional()
    .isLength({ min: 3, max: 200 })
    .withMessage("Title debe tener entre 3 y 200 caracteres"),

  body("content")
    .optional()
    .isLength({ min: 50 })
    .withMessage("Content debe tener mínimo 50 caracteres"),

  body("excerpt")
    .optional()
    .isLength({ max: 500 })
    .withMessage("Excerpt debe tener máximo 500 caracteres"),

  body("status")
    .optional()
    .isIn(["published", "archived"])
    .withMessage('Status debe ser "published" o "archived"'),
];
