import { Router } from "express";
import { getAllUsuariosController, filterUsuariosByRoleController, filterUsuariosByMultipleCriteriaController, getUsuarioByEmailController, createUsuarioController } from "../src/controllers/usuarios.controller.js";

const router = Router();

// Ruta para obtener todos los usuarios con paginación y ordenamiento
router.get('/usuarios', getAllUsuariosController);

// Ruta para obtener un usuario específico por email
router.get('/usuarios/:email', getUsuarioByEmailController);

// Ruta para filtrar usuarios por rol (con paginación opcional)
router.get('/usuarios/filtro/rol/:rol', filterUsuariosByRoleController);

// Ruta para filtrar usuarios por múltiples criterios
router.get('/usuarios/filtro/buscar', filterUsuariosByMultipleCriteriaController);

// Ruta para crear un nuevo usuario
router.post('/usuarios', createUsuarioController);

export default router;