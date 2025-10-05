import TagModel from "../models/tag.model.js";

export const createTag = async (req, res) => {
  try {
    const newTag = await TagModel.create(req.body);
    return res
      .status(201)
      .json({ message: "Etiqueta creada correctamente", data: newTag });
  } catch (error) {
    return res.status(500).json({
      message: "Error interno del servidor",
      error: error.message,
    });
  }
};

export const getTags = async (req, res) => {
  try {
    const tags = await TagModel.findAll({
      where: { deleted_at: null },
      order: [["created_at", "DESC"]],
    });

    if (!tags || tags.length === 0) {
      return res.status(200).json({
        message: "No hay etiquetas disponibles",
        data: [],
      });
    }

    return res.status(200).json({
      message: "Etiquetas obtenidas correctamente",
      data: tags,
      total: tags.length,
    });
  } catch (error) {
    console.error("Error en getTags:", error);
    return res.status(500).json({
      message: "Error interno del servidor",
      error: error.message,
    });
  }
};

export const getTagById = async (req, res) => {
  try {
    const tag = await TagModel.findByPk(req.params.id);
    if (!tag) {
      return res.status(404).json({ message: "Etiqueta no encontrada" });
    }
    return res
      .status(200)
      .json({ message: "Etiqueta obtenida correctamente", data: tag });
  } catch (error) {
    return res.status(500).json({
      message: "Error interno del servidor",
      error: error.message,
    });
  }
};

export const updateTag = async (req, res) => {
  try {
    await TagModel.update(req.body, {
      where: { id: req.params.id },
    });
    const updatedTag = await TagModel.findByPk(req.params.id);
    return res.status(200).json({
      message: "Etiqueta actualizada correctamente",
      data: updatedTag,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error interno del servidor",
      error: error.message,
    });
  }
};

export const deleteTag = async (req, res) => {
  try {
    await TagModel.destroy({
      where: { id: req.params.id },
    });
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({
      message: "Error interno del servidor",
      error: error.message,
    });
  }
};
