import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import UserModel from "./user.model.js";

const ArticleModel = sequelize.define(
  "Article",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    excerpt: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("published", "archived"),
      allowNull: false,
      defaultValue: "published",
    },
  },
  {
    // Configuraciones del modelo
    tableName: "articles",
    timestamps: true, // Habilita created_at y updated_at automáticamente
    createdAt: "created_at",
    updatedAt: "updated_at",
    underscored: true, // Usa snake_case para los nombres de columnas
  }
);

UserModel.hasMany(ArticleModel, { foreignKey: "author_id", as: "articles" });
ArticleModel.belongsTo(UserModel, { foreignKey: "author_id", as: "author" });

export default ArticleModel;
