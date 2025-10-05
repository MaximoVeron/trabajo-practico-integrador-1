import { body, param } from "express-validator";
import TagModel from "../../models/tag.model.js";

// Validación base para el nombre de la tag
const nameValidation = body("name")
  .notEmpty()
  .withMessage("Name es obligatorio")
  .isLength({ min: 2, max: 30 })
  .withMessage("Name debe tener entre 2 y 30 caracteres")
  .matches(/^\S+$/)
  .withMessage("Name no debe contener espacios")
  .trim()
  .toLowerCase() // Convertir a minúsculas para evitar duplicados por mayúsculas/minúsculas
  .custom(async (value) => {
    const existingTag = await TagModel.findOne({
      where: {
        name: value,
        deleted_at: null, // Solo verificar tags no eliminadas
      },
    });
    if (existingTag) {
      throw new Error("Ya existe una tag con este nombre");
    }
    return true;
  });

// Validación para crear tag
export const createTagValidation = [nameValidation];

// Validación para actualizar tag
export const updateTagValidation = [
  body("name")
    .notEmpty()
    .withMessage("Name es obligatorio")
    .isLength({ min: 2, max: 30 })
    .withMessage("Name debe tener entre 2 y 30 caracteres")
    .matches(/^\S+$/)
    .withMessage("Name no debe contener espacios")
    .trim()
    .toLowerCase()
    .custom(async (value, { req }) => {
      const existingTag = await TagModel.findOne({
        where: {
          name: value,
          deleted_at: null,
          id: { [Op.ne]: req.params.id }, // Excluir la tag actual
        },
      });
      if (existingTag) {
        throw new Error("Ya existe una tag con este nombre");
      }
      return true;
    }),
];

// Validación para eliminar tag
export const deleteTagValidation = [
  param("id")
    .notEmpty()
    .withMessage("El ID es requerido")
    .isInt()
    .withMessage("El ID debe ser un número")
    .custom(async (value) => {
      const tag = await TagModel.findByPk(value);
      if (!tag) {
        throw new Error("Tag no encontrada");
      }
      if (tag.deleted_at !== null) {
        throw new Error("La tag ya fue eliminada");
      }
      return true;
    }),
];
