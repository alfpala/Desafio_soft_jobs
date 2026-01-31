import { createUsuario, getFullUsuarioByEmail, comparePassword, getAllUsuarios } from '../models/usuarios.models.js';
import { signToken, decodeToken } from '../middlewares/jwtHandler.js';
import { HATEOAS } from '../helpers/hateoas.js';

// Registrar nuevo usuario
export const registerController = async (req, res, next) => {
  try {
    const { email, password, rol, lenguage } = req.body;

    // Validar email único
    const usuarioExistente = await getFullUsuarioByEmail(email);
    if (usuarioExistente) {
      return res.status(400).json({ error: 'El email ya está registrado' });
    }

    // Crear usuario
    const nuevoUsuario = await createUsuario(email, password, rol, lenguage);

    // Firmar token JWT
    const token = signToken({
      id: nuevoUsuario.id,
      email: nuevoUsuario.email,
      rol: nuevoUsuario.rol
    });

    console.log(`Usuario registrado: ${email}`);

    const usuarioWithHateoas = await HATEOAS('usuarios', [nuevoUsuario]);

    res.status(201).json({
      mensaje: 'Usuario registrado exitosamente',
      usuario: usuarioWithHateoas.results[0],
      token
    });
  } catch (error) {
    next(error);
  }
};

// Login de usuario
export const loginController = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Obtener usuario de BD
    const usuario = await getFullUsuarioByEmail(email);
    if (!usuario) {
      return res.status(401).json({ error: 'Email o contraseña incorrectos' });
    }

    // Comparar contraseñas
    const passwordValida = await comparePassword(password, usuario.password);
    if (!passwordValida) {
      return res.status(401).json({ error: 'Email o contraseña incorrectos' });
    }

    // Firmar token JWT
    const token = signToken({
      id: usuario.id,
      email: usuario.email,
      rol: usuario.rol
    });

    console.log(`Login exitoso: ${email}`);

    res.status(200).json({
      mensaje: 'Login exitoso',
      usuario: {
        id: usuario.id,
        email: usuario.email,
        rol: usuario.rol,
        lenguage: usuario.lenguage
      },
      token
    });
  } catch (error) {
    next(error);
  }
};

// Obtener perfil del usuario autenticado
export const profileController = async (req, res, next) => {
  try {
    // req.user viene del middleware validateToken
    const usuarioId = req.user.id;
    const usuarioEmail = req.user.email;

    res.status(200).json({
      mensaje: 'Perfil obtenido exitosamente',
      usuario: {
        id: usuarioId,
        email: usuarioEmail,
        rol: req.user.rol
      }
    });
  } catch (error) {
    next(error);
  }
};
