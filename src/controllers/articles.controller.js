import ArticleModel from "../models/article.model.js";

// ●  POST /api/articles → Crear artículo. (usuario autenticado)
import TagModel from "../models/tag.model.js";

export const createArticle = async (req, res) => {
  try {
    // 1. Separamos los tags del resto de datos
    const { tags, ...articleData } = req.body;

    // 2. Creamos el artículo
    const newArticle = await ArticleModel.create({
      ...articleData,
      author_id: req.user.id, // Agregamos automáticamente el autor
    });

    // 3. Si hay tags, las procesamos
    if (tags && tags.length > 0) {
      // Por cada tag que nos envían
      for (const tagName of tags) {
        // Buscamos o creamos la tag
        const [tag] = await TagModel.findOrCreate({
          where: { name: tagName.toLowerCase() },
        });

        // Asociamos la tag al artículo
        await newArticle.addTag(tag);
      }

      // Recargamos el artículo para incluir las tags
      await newArticle.reload({
        include: ["tags"],
      });
    }

    return res.status(201).json({
      message: "Artículo creado correctamente",
      data: newArticle,
    });
  } catch (error) {
    console.error("Error al crear artículo:", error);
    return res.status(500).json({
      message: "Error interno del servidor",
      error: error.message,
    });
  }
};

// ●  GET /api/articles → Listar artículos publicados. (usuario autenticado)
export const getArticles = async (req, res) => {
  try {
    const articles = await ArticleModel.findAll({
      where: { deleted_at: null },
    });

    return res
      .status(200)
      .json({ message: "usuarios encontrados correctamente", data: articles });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "error interno del servidor", error: error.message });
  }
};

// ●  GET /api/articles/:id → Obtener artículo por su id. (usuario autenticado)
export const getArticleById = async (req, res) => {
  try {
    const article = await ArticleModel.findByPk(req.params.id);

    if (!article) {
      return res
        .status(404)
        .json({ message: "El artículo no existe", data: null });
    }

    if (article.deleted_at !== null) {
      return res
        .status(404)
        .json({ message: "El artículo fue eliminado", data: null });
    }

    return res
      .status(200)
      .json({ message: "Artículo encontrado", data: article });
  } catch (error) {
    console.error("Error en getArticleById:", error);
    return res
      .status(500)
      .json({ message: "Error interno del servidor", error: error.message });
  }
};

// ●  GET /api/articles/user → Listar artículos publicados del usuario logueado. (usuario
// autenticado)
export const userArticles = async (req, res) => {
  try {
    const articles = await ArticleModel.findAll({
      where: {
        author_id: req.user.id,
        deleted_at: null, // Solo artículos no eliminados
      },
      order: [
        ["created_at", "DESC"], // Ordenar por fecha de creación, más recientes primero
      ],
    });

    // Si no hay artículos, devolver array vacío
    if (!articles || articles.length === 0) {
      return res.status(200).json({
        message: "No se encontraron artículos para este usuario",
        data: [],
      });
    }

    return res.status(200).json({
      message: "Artículos encontrados exitosamente",
      data: articles,
      total: articles.length,
    });
  } catch (error) {
    console.error("Error en userArticles:", error);
    return res.status(500).json({
      message: "Error interno del servidor",
      error: error.message,
    });
  }
};

// ●  PUT /api/articles/:id → Actualizar artículo (solo autor o admin).
export const updateArticle = async (req, res) => {
  try {
    // 1. Separamos los tags del resto de datos
    const { tags, ...articleData } = req.body;

    // 2. Verificar si el artículo existe y no está eliminado
    const article = await ArticleModel.findOne({
      where: {
        id: req.params.id,
        deleted_at: null,
      },
      include: ["tags"], // Incluimos las tags actuales
    });

    if (!article) {
      return res.status(404).json({
        message: "El artículo no existe o fue eliminado",
        data: null,
      });
    }

    // 3. Verificar si el usuario es el autor o admin
    if (article.author_id !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({
        message: "No tienes permiso para actualizar este artículo",
        data: null,
      });
    }

    // 4. Actualizar los datos básicos del artículo
    await article.update(articleData);

    // 5. Si enviaron tags nuevas, actualizarlas
    if (tags && Array.isArray(tags)) {
      // Primero removemos todas las tags actuales
      await article.setTags([]);

      // Agregamos las nuevas tags una por una
      for (const tagName of tags) {
        const [tag] = await TagModel.findOrCreate({
          where: { name: tagName.toLowerCase() },
        });
        await article.addTag(tag);
      }
    }

    // 6. Obtener el artículo actualizado con sus tags
    const updatedArticle = await ArticleModel.findByPk(req.params.id, {
      include: ["tags"],
    });

    return res.status(200).json({
      message: "Artículo actualizado correctamente",
      data: updatedArticle,
    });
  } catch (error) {
    console.error("Error en updateArticle:", error);
    return res.status(500).json({
      message: "Error interno del servidor",
      error: error.message,
    });
  }
};

// ●  DELETE /api/articles/:id → Eliminación lógica (solo autor o admin)
export const deleteArticle = async (req, res) => {
  try {
    // Verificar si el artículo existe y no está eliminado
    const article = await ArticleModel.findByPk(req.params.id);

    if (!article) {
      return res.status(404).json({
        message: "El artículo no existe",
        data: null,
      });
    }

    if (article.deleted_at !== null) {
      return res.status(400).json({
        message: "El artículo ya fue eliminado",
        data: null,
      });
    }

    // Verificar si el usuario es el autor o admin
    if (article.author_id !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({
        message: "No tienes permiso para eliminar este artículo",
        data: null,
      });
    }

    // Realizar el soft delete
    await ArticleModel.destroy({
      where: {
        id: req.params.id,
        deleted_at: null,
      },
    });

    return res.status(200).json({
      message: "Artículo eliminado correctamente",
      data: null,
    });
  } catch (error) {
    console.error("Error en deleteArticle:", error);
    return res.status(500).json({
      message: "Error interno del servidor",
      error: error.message,
    });
  }
};
