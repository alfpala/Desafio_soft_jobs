
import { getAllUsuarios, getUsuariosWithParams, filterUsuariosByRole, getUsuariosFiltered, getUsuarioByEmail, createUsuario } from '../models/usuarios.models.js';
import pagination from '../helpers/paginator.js';
import { HATEOAS } from '../helpers/hateoas.js';

// Obtener todos los usuarios
export const getAllUsuariosController = async (req, res, next) => {
  try {
    const { limits, page = 1, order_by } = req.query;

    let usuarios;
    if (limits && order_by) {
      // Validar limits y pagina
      const limitsInt = Number(limits);
      const pageInt = Number(page);
      if (isNaN(limitsInt) || limitsInt < 1 || isNaN(pageInt) || pageInt < 1) {
        return res.status(400).json({ error: "Parámetros 'limits' y 'page' deben ser números enteros positivos." });
      }
      const offset = (pageInt - 1) * limitsInt;
      usuarios = await getUsuariosWithParams(order_by, limitsInt, offset);
    } else {
      usuarios = await getAllUsuarios();
    }

    const usuariosWithHateoas = await HATEOAS('usuarios', usuarios);
    res.status(200).json(usuariosWithHateoas);
  } catch (error) {
    next(error);
  }
};

// Filtrar usuarios por rol
export const filterUsuariosByRoleController = async (req, res, next) => {
  try {
    const { rol } = req.params;
    const { page = 1, items = 10 } = req.query;

    // Validar que rol esté presente
    if (!rol) {
      return res.status(400).json({ error: "El parámetro 'rol' es requerido." });
    }

    // Obtener usuarios filtrados
    const usuarios = await filterUsuariosByRole(rol);

    // Aplicar paginación si se especifica
    let paginatedData;
    if (page && items) {
      paginatedData = pagination({ data: usuarios, items, page });
    } else {
      paginatedData = { results: usuarios };
    }

    // Aplicar HATEOAS
    const usuariosWithHateoas = await HATEOAS('usuarios', paginatedData.results);

    // Combinar con info de paginación
    const response = {
      ...paginatedData,
      results: usuariosWithHateoas.results
    };

    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
};

// Filtrar usuarios por múltiples criterios
export const filterUsuariosByMultipleCriteriaController = async (req, res, next) => {
  try {
    const { email, rol, lenguage, page = 1, items = 10 } = req.query;
    const pageInt = Number(page);
    const itemsInt = Number(items);

    if (isNaN(pageInt) || pageInt < 1 || isNaN(itemsInt) || itemsInt < 1) {
      return res.status(400).json({ error: "Los parámetros 'page' e 'items' deben ser números enteros positivos." });
    }

    // Obtener usuarios filtrados
    const usuarios = await getUsuariosFiltered(email, rol, lenguage);

    // Aplicar paginación
    const paginatedData = pagination({ data: usuarios, items: itemsInt, page: pageInt });

    // Aplicar HATEOAS
    const usuariosWithHateoas = await HATEOAS('usuarios', paginatedData.results);

    // Combinar con info de paginación
    const response = {
      ...paginatedData,
      results: usuariosWithHateoas.results
    };

    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
};

// Obtener usuario por email
export const getUsuarioByEmailController = async (req, res, next) => {
  try {
    const { email } = req.params;

    if (!email) {
      return res.status(400).json({ error: "El parámetro 'email' es requerido." });
    }

    const usuario = await getUsuarioByEmail(email);

    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const usuarioWithHateoas = await HATEOAS('usuarios', [usuario]);
    res.status(200).json(usuarioWithHateoas.results[0]);
  } catch (error) {
    next(error);
  }
};

// Crear nuevo usuario
export const createUsuarioController = async (req, res, next) => {
  try {
    const { email, password, rol, lenguage } = req.body;

    // Validar parámetros requeridos
    if (!email || !password) {
      return res.status(400).json({ error: "Email y password son requeridos." });
    }

    // Verificar si el usuario ya existe
    const usuarioExistente = await getUsuarioByEmail(email);
    if (usuarioExistente) {
      return res.status(400).json({ error: "El email ya está registrado." });
    }

    // Crear nuevo usuario
    const nuevoUsuario = await createUsuario(email, password, rol, lenguage);

    const usuarioWithHateoas = await HATEOAS('usuarios', [nuevoUsuario]);
    res.status(201).json(usuarioWithHateoas.results[0]);
  } catch (error) {
    next(error);
  }
};