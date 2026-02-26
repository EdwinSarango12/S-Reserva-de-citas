import express from 'express';
import {
    obtenerCitas,
    obtenerCitaId,
    crearCita,
    actualizarCita,
    eliminarCita,
    obtenerCitasPorPaciente,
    obtenerCitasPorEspecialidad
} from '../controllers/Citas_controller.js';

const router = express.Router();

// Rutas CRUD
router.get('/', obtenerCitas);
router.get('/:id', obtenerCitaId);
router.post('/', crearCita);
router.put('/:id', actualizarCita);
router.delete('/:id', eliminarCita);

// Rutas adicionales
router.get('/paciente/:pacienteId', obtenerCitasPorPaciente);
router.get('/especialidad/:especialidadId', obtenerCitasPorEspecialidad);

export default router;
