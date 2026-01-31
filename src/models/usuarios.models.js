import pool from '../../db/config.js';
import bcrypt from 'bcryptjs';

// Obtener todas los usuarios
export const getAllUsuarios = async () => {
  const allUsuarios = await pool.query('SELECT id, email, rol, lenguage FROM usuarios ORDER BY id DESC');
  return allUsuarios.rows;
};

// Obtener usuarios con parámetros de orden, límite y desplazamiento
export const getUsuariosWithParams = async (orderBy, limit, offset) => {
  const validFields = ['id', 'email', 'rol', 'lenguage'];
  const [field, direction] = orderBy.split('_');
  if (!validFields.includes(field) || !['ASC', 'DESC'].includes(direction.toUpperCase())) {
    throw new Error('Parámetro order_by inválido');
  }
  const query = `SELECT id, email, rol, lenguage FROM usuarios ORDER BY ${field} ${direction} LIMIT $1 OFFSET $2`;
  const result = await pool.query(query, [limit, offset]);
  return result.rows;
};

// Filtrar usuarios por rol
export const filterUsuariosByRole = async (role) => {
  const filteredUsuarios = await pool.query('SELECT id, email, rol, lenguage FROM usuarios WHERE rol = $1', [role]);
  return filteredUsuarios.rows;
};

// Filtrar usuarios por múltiples criterios
export const getUsuariosFiltered = async (email, rol, lenguage) => {
  let query = 'SELECT id, email, rol, lenguage FROM usuarios WHERE 1=1';
  const values = [];
  let paramIndex = 1;

  if (email) {
    query += ` AND email ILIKE $${paramIndex}`;
    values.push(`%${email}%`);
    paramIndex++;
  }
  if (rol) {
    query += ` AND rol = $${paramIndex}`;
    values.push(rol);
    paramIndex++;
  }
  if (lenguage) {
    query += ` AND lenguage = $${paramIndex}`;
    values.push(lenguage);
    paramIndex++;
  }

  const result = await pool.query(query, values);
  return result.rows;
};

// Obtener usuario por email (útil para login)
export const getUsuarioByEmail = async (email) => {
  const usuario = await pool.query('SELECT id, email, password, rol, lenguage FROM usuarios WHERE email = $1', [email]);
  return usuario.rows[0];
};

// Crear nuevo usuario con contraseña encriptada
export const createUsuario = async (email, password, rol = 'usuario', lenguage = 'español') => {
  // Encriptar la contraseña
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const query = 'INSERT INTO usuarios (email, password, rol, lenguage) VALUES ($1, $2, $3, $4) RETURNING id, email, rol, lenguage';
  const result = await pool.query(query, [email, hashedPassword, rol, lenguage]);
  return result.rows[0];
};

// Comparar contraseñas encriptadas
export const comparePassword = async (plainPassword, hashedPassword) => {
  return await bcrypt.compare(plainPassword, hashedPassword);
};

// Obtener usuario completo (con contraseña) - solo para login
export const getFullUsuarioByEmail = async (email) => {
  const usuario = await pool.query('SELECT id, email, password, rol, lenguage FROM usuarios WHERE email = $1', [email]);
  return usuario.rows[0];
};