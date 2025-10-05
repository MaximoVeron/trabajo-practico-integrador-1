import ProfileModel from "../models/profile.model.js";
import UserModel from "../models/user.model.js";

export const getUsers = async (req, res) => {
  try {
    const users = await UserModel.findAll({
      where: {
        deleted_at: null,
      },
      attributes: { exclude: ["password"] },
      include: [
        {
          model: ProfileModel,
          as: "profile",
          attributes: ["first_name", "last_name"],
          required: false, //usuarios sin perfil también aparecen
        },
      ],
    });

    return res.status(200).json({
      message: "Usuarios obtenidos exitosamente",
      data: users,
      total: users.length,
    });
  } catch (error) {
    console.error("Error en getUsers:", error);
    return res.status(500).json({
      message: "Error interno del servidor",
      error: error.message,
    });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await UserModel.findByPk(req.params.id, {
      where: { deleted_at: null },
      attributes: { exclude: ["password"] },
      include: [
        {
          model: ProfileModel,
          as: "profile",
          attributes: ["first_name", "last_name"],
          required: false,
        },
      ],
    });

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    return res
      .status(200)
      .json({ message: "Usuario obtenido correctamente", data: user });
  } catch (error) {
    console.error("Error en getUserById:", error);
    return res.status(500).json({
      message: "Error interno del servidor",
      error: error.message,
    });
  }
};

export const updateUser = async (req, res) => {
  try {
    await UserModel.update(req.body, {
      where: { id: req.params.id },
    });

    const updatedUser = await UserModel.findByPk(req.params.id, {
      attributes: { exclude: ["password"] },
    });

    return res.status(200).json({
      message: "Usuario actualizado correctamente",
      data: updatedUser,
    });
  } catch (error) {
    console.error("Error en updateUser:", error);
    return res.status(500).json({
      message: "Error interno del servidor",
      error: error.message,
    });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await UserModel.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    await UserModel.destroy({
      where: { id: req.params.id },
    });

    return res.status(200).json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    console.error("Error en deleteUser:", error);
    return res.status(500).json({
      message: "Error interno del servidor",
      error: error.message,
    });
  }
};
