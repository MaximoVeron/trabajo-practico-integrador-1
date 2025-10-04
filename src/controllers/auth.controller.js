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
    console.error('Error en register:', error);
    
    // Si es error de validación de Sequelize
    if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ 
        message: "Error de validación", 
        error: error.message,
        details: error.errors?.map(e => e.message) 
      });
    }
    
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
    console.error('Error en login:', error);
    return res
      .status(500)
      .json({ message: "Error en login", error: error.message });
  }
};

export const logout = (req, res) => {
  try {
    res.clearCookie("token"); // Eliminar cookie del navegador
    return res.status(200).json({ message: "Logout exitoso" });
  } catch (error) {
    console.error('Error en logout:', error);
    return res
      .status(500)
      .json({ message: "Error en logout", error: error.message });
  }
};
