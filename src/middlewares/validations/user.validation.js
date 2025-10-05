import { body, param } from "express-validator";
import UserModel from "../../models/user.model.js";

// Validaciones comunes que se pueden reutilizar
const usernameValidation = body("username")
  .isLength({ min: 3, max: 20 })
  .withMessage("Username debe tener entre 3 y 20 caracteres")
  .isAlphanumeric()
  .withMessage("Username solo puede contener letras y números")
  .custom(async (value) => {
    const user = await UserModel.findOne({ where: { username: value } });
    if (user) {
      throw new Error("Este username ya está en uso");
    }
    return true;
  });

const emailValidation = body("email")
  .isEmail()
  .withMessage("Email debe tener un formato válido")
  .normalizeEmail()
  .custom(async (value) => {
    const user = await UserModel.findOne({ where: { email: value } });
    if (user) {
      throw new Error("Este email ya está registrado");
    }
    return true;
  });

const passwordValidation = body("password")
  .isLength({ min: 8 })
  .withMessage("Password debe tener mínimo 8 caracteres")
  .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
  .withMessage(
    "Password debe contener al menos una mayúscula, una minúscula y un número"
  );

const roleValidation = body("role")
  .optional()
  .isIn(["user", "admin"])
  .withMessage('Role debe ser "user" o "admin"');

// Validación para crear usuario
export const createUserValidation = [
  usernameValidation,
  emailValidation,
  passwordValidation,
  roleValidation,
  // Campos requeridos
  body("username").notEmpty().withMessage("Username es requerido"),
  body("email").notEmpty().withMessage("Email es requerido"),
  body("password").notEmpty().withMessage("Password es requerido"),
];

// Validación para login
export const loginValidation = [
  body("username").notEmpty().withMessage("Username es requerido"),
  body("password").notEmpty().withMessage("Password es requerido"),
];

// Validación para actualizar usuario
export const updateUserValidation = [
  body("username")
    .optional()
    .isLength({ min: 3, max: 20 })
    .withMessage("Username debe tener entre 3 y 20 caracteres")
    .isAlphanumeric()
    .withMessage("Username solo puede contener letras y números")
    .custom(async (value, { req }) => {
      const user = await UserModel.findOne({ where: { username: value } });
      if (user && user.id !== parseInt(req.params.id)) {
        throw new Error("Este username ya está en uso");
      }
      return true;
    }),
  body("email")
    .optional()
    .isEmail()
    .withMessage("Email debe tener un formato válido")
    .normalizeEmail()
    .custom(async (value, { req }) => {
      const user = await UserModel.findOne({ where: { email: value } });
      if (user && user.id !== parseInt(req.params.id)) {
        throw new Error("Este email ya está registrado");
      }
      return true;
    }),
  body("password")
    .optional()
    .isLength({ min: 8 })
    .withMessage("Password debe tener mínimo 8 caracteres")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage(
      "Password debe contener al menos una mayúscula, una minúscula y un número"
    ),
  roleValidation,
];

// Validación para eliminar usuario
export const deleteUserValidation = [
  param("id")
    .notEmpty()
    .withMessage("El ID es requerido")
    .isInt()
    .withMessage("El ID debe ser un número")
    .custom(async (value) => {
      const user = await UserModel.findByPk(value);
      if (!user) {
        throw new Error("Usuario no encontrado");
      }
      return true;
    }),
];
