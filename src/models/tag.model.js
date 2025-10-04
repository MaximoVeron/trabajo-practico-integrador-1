import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const TagModel = sequelize.define(
  "Tag",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(30),
      allowNull: false,
      unique: true,
    },
  },
  {
    // Configuraciones del modelo
    tableName: "tags",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    underscored: true, // Usa snake_case para los nombres de columnas
  }
);

export default TagModel;
