import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";

// Importar routers
import authRoutes from './routers/Auth_routes.js';
import pacientesRoutes from './routers/Pacientes_routes.js';
import especialidadesRoutes from './routers/Especialidades_routes.js';
import citasRoutes from './routers/Citas_routes.js';

// Inicializaciones
const app = express();
dotenv.config();

const corsOptions = {
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configuración del puerto
app.set('port', process.env.PORT || 3000);

// Rutas
app.get('/', (req, res) => {
  res.json({ message: "Servidor de Citas Médicas activo" });
});

app.use('/api/auth', authRoutes);
app.use('/api/pacientes', pacientesRoutes);
app.use('/api/especialidades', especialidadesRoutes);
app.use('/api/citas', citasRoutes);

// Manejo 404
app.use((req, res) => res.status(404).json({ message: "Endpoint no encontrado - 404" }));

const server = http.createServer(app);

const io = new Server(server, {
  cors: corsOptions,
});

// Socket.IO (opcional para real-time)
io.on("connection", (socket) => {
  console.log("Usuario conectado:", socket.id);

  socket.on("disconnect", () => {
    console.log("Usuario desconectado:", socket.id);
  });
});

export { app, server, io };


