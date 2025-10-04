import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import ArticleModel from "./article.model.js";
import TagModel from "./tag.model.js";

const ArticleTagModel = sequelize.define(
  "ArticleTag",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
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

// Relaciones muchos-a-muchos
ArticleModel.belongsToMany(TagModel, {
  through: ArticleTagModel,
  foreignKey: "article_id",
  otherKey: "tag_id",
  as: "tags",
});
TagModel.belongsToMany(ArticleModel, {
  through: ArticleTagModel,
  foreignKey: "tag_id",
  otherKey: "article_id",
  as: "articles",
});

export default ArticleTagModel;
