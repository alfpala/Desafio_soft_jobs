import { Router } from "express";
import { registerController, loginController, profileController } from "../src/controllers/auth.controller.js";
import { validateCredentials } from "../src/middlewares/validateCredentials.js";
import { validateToken } from "../src/middlewares/jwtHandler.js";

const router = Router();

// Ruta para registrar nuevo usuario
router.post('/register', validateCredentials, registerController);

// Ruta para login
router.post('/login', validateCredentials, loginController);

// Ruta para obtener perfil (requiere token válido)
router.get('/profile', validateToken, profileController);

export default router;
