import express from 'express';
import {
    obtenerPacientes,
    obtenerPacienteId,
    crearPaciente,
    actualizarPaciente,
    eliminarPaciente
} from '../controllers/Pacientes_controller.js';

const router = express.Router();

// Rutas CRUD
router.get('/', obtenerPacientes);
router.get('/:id', obtenerPacienteId);
router.post('/', crearPaciente);
router.put('/:id', actualizarPaciente);
router.delete('/:id', eliminarPaciente);

export default router;
