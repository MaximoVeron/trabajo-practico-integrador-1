import { body } from "express-validator";

export const tagValidation = [
  body("name")
    .notEmpty()
    .withMessage("Name es obligatorio")
    .isLength({ min: 2, max: 30 })
    .withMessage("Name debe tener entre 2 y 30 caracteres")
    .matches(/^\S+$/)
    .withMessage("Name no debe contener espacios")
    .trim(),
];
