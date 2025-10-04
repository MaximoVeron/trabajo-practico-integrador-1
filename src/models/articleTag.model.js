import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import ArticleModel from "./article.model.js";
import TagModel from "./tag.model.js";

// 🔧 MÉTODO 1: CASCADE a nivel de Base de Datos (EN LOS CAMPOS)
// ✅ Recomendado: Más rápido y confiable
const ArticleTagModel = sequelize.define(
  "ArticleTag",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    article_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: ArticleModel,
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE", // ← MÉTODO 1: Base de datos elimina automáticamente
    },
    tag_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: TagModel,
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE", // ← MÉTODO 1: Base de datos elimina automáticamente
    },
  },
  {
    // Configuraciones del modelo
    tableName: "article_tags",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    underscored: true, // Usa snake_case para los nombres de columnas
    indexes: [
      {
        unique: true,
        fields: ["article_id", "tag_id"], // Índice único compuesto para evitar duplicados
      },
    ],
  }
);

ArticleModel.belongsToMany(TagModel, {
  through: ArticleTagModel,
  foreignKey: "article_id",
  otherKey: "tag_id",
  as: "tags",
  //onDelete: "CASCADE", // ← MÉTODO 2: Sequelize elimina por software
});
TagModel.belongsToMany(ArticleModel, {
  through: ArticleTagModel,
  foreignKey: "tag_id",
  otherKey: "article_id",
  as: "articles",
  //onDelete: "CASCADE", // ← MÉTODO 2: Sequelize elimina por software
});

// MÉTODO 1 (campos) = más rápido y confiable
// MÉTODO 2 (relaciones) = más flexible pero más lento

export default ArticleTagModel;
