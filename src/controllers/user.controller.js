import UserModel from "../models/user.model";

export const getUsers = async (req, res) => {
  try {
    const users = await UserModel.findAll({ deleted_at: null });
    if (!users) {
      return res.status(400).json({ message: "algo salio mal" });
    }
    return res.status(200).json({ data: users });
  } catch (error) {
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};
