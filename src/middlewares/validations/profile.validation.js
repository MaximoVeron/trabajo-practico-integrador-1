import { body } from "express-validator";

export const profileValidation = [
  body("first_name")
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage("First name debe tener entre 2 y 50 caracteres")
    .isAlpha("es-ES", { ignore: " " })
    .withMessage("First name solo puede contener letras"),

  body("last_name")
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage("Last name debe tener entre 2 y 50 caracteres")
    .isAlpha("es-ES", { ignore: " " })
    .withMessage("Last name solo puede contener letras"),

  body("biography")
    .optional()
    .isLength({ max: 500 })
    .withMessage("Biography debe tener máximo 500 caracteres"),

  body("avatar_url")
    .optional()
    .isURL()
    .withMessage("Avatar URL debe tener un formato válido"),
];
