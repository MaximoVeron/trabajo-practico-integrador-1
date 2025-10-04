import { body } from "express-validator";

export const userValidation = [
  body("username")
    .isLength({ min: 3, max: 20 })
    .withMessage("Username debe tener entre 3 y 20 caracteres")
    .isAlphanumeric()
    .withMessage("Username solo puede contener letras y números"),
  body("email")
    .isEmail()
    .withMessage("Email debe tener un formato válido")
    .normalizeEmail(),

  body("password")
    .isLength({ min: 8 })
    .withMessage("Password debe tener mínimo 8 caracteres")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage(
      "Password debe contener al menos una mayúscula, una minúscula y un número"
    ),

  body("role")
    .optional()
    .isIn(["user", "admin"])
    .withMessage('Role debe ser "user" o "admin"'),
];

export const loginValidation = [
  body("username").notEmpty().withMessage("Username es requerido"),

  body("password").notEmpty().withMessage("Password es requerido"),
];
