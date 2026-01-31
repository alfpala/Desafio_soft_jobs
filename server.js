
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import logger from "./src/middlewares/logger.js";
import { errorHandler } from "./src/middlewares/errorHandler.js";
import usuariosRouter from "./route/usuarios.route.js";
import authRouter from "./route/auth.route.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// ===== MIDDLEWARES DE APLICACIÓN =====
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logger - Reporta las consultas en terminal
app.use(logger);

// ===== RUTAS =====
// Rutas de autenticación (register, login, profile)
app.use('/auth', authRouter);

// Rutas de usuarios
app.use('/', usuariosRouter);

// ===== MIDDLEWARE DE MANEJO DE ERRORES (DEBE SER ÚLTIMO) =====
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`✅ Servidor activo en http://localhost:${PORT}`);
});
