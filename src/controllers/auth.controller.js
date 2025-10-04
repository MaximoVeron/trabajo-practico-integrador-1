import { comparePassword, hashPassword } from "../helpers/bcrypt.js";
import { generateToken } from "../helpers/jwb.js";
import ProfileModel from "../models/profile.model.js";
import UserModel from "../models/user.model.js";

export const register = async (req, res) => {
  try {
    const { first_name, last_name, username, email, password } = req.body;

    // 1. Hashear la contraseña ANTES de guardar
    const hashedPassword = await hashPassword(password);

    // 2. Crear usuario primero
    const user = await UserModel.create({
      username,
      email,
      password: hashedPassword,
    });

    // 3. Crear perfil asociado al usuario
    await ProfileModel.create({
      user_id: user.id,
      first_name,
      last_name,
    });

    return res.status(201).json({ message: "Usuario registrado exitosamente" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error al registrar usuario", error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // 1. Buscar usuario en la base de datos
    const user = await UserModel.findOne({
      where: { username },
    });

    if (!user) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    // 2. Comparar contraseña ingresada con hash almacenado
    const validPassword = await comparePassword(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    // 3. Si la contraseña es correcta, generar JWT
    const token = generateToken({
      id: user.id,
      username: user.username,
      first_name: user.profile?.first_name,
      last_name: user.profile?.last_name,
    });

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 60, // 1 hora
    });

    return res.json({ message: "Login exitoso" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error en login", error: error.message });
  }
};

export const getProfile = async (req, res) => {
  const userId = req.user.id;
  try {
    if (!req.user || !userId) {
      return res.status(401).json({
        message: "No autenticado",
        error: "Token requerido o inválido",
      });
    }

    const profile = await ProfileModel.findOne({
      where: { user_id: parseInt(userId) },
    });

    if (!profile) {
      return res
        .status(404)
        .json({ message: "No se encontró el perfil del usuario" });
    }

    return res
      .status(200)
      .json({ message: "Perfil encontrado", data: profile });
  } catch (error) {
    console.error("Error en getProfile:", error);
    return res
      .status(500)
      .json({ message: "Error al obtener el perfil", error: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    if (!req.user || !userId) {
      return res.status(401).json({
        message: "No autenticado",
        error: "Token requerido o inválido",
      });
    }

    // Buscar el perfil existente
    const profile = await ProfileModel.findOne({
      where: { user_id: parseInt(userId) },
    });

    if (!profile) {
      return res
        .status(404)
        .json({ message: "No se encontró el perfil del usuario" });
    }

    // Actualizar con WHEREcy devolver el perfil actualizado
    await ProfileModel.update(req.body, {
      where: { user_id: parseInt(userId) },
    });

    // Obtener el perfil actualizado
    const updatedProfile = await ProfileModel.findOne({
      where: { user_id: parseInt(userId) },
    });

    return res.status(200).json({
      message: "Perfil actualizado exitosamente",
      data: updatedProfile,
    });
  } catch (error) {
    console.error("Error en updateProfile:", error);
    return res.status(500).json({
      message: "Error al actualizar el perfil",
      error: error.message,
    });
  }
};

export const logout = (req, res) => {
  try {
    res.clearCookie("token"); // Eliminar cookie del navegador
    return res.status(200).json({ message: "Logout exitoso" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error en logout", error: error.message });
  }
};
