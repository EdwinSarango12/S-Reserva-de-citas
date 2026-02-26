import express from 'express';
import {
    obtenerEspecialidades,
    obtenerEspecialidadId,
    crearEspecialidad,
    actualizarEspecialidad,
    eliminarEspecialidad
} from '../controllers/Especialidades_controller.js';

const router = express.Router();

// Rutas CRUD
router.get('/', obtenerEspecialidades);
router.get('/:id', obtenerEspecialidadId);
router.post('/', crearEspecialidad);
router.put('/:id', actualizarEspecialidad);
router.delete('/:id', eliminarEspecialidad);

export default router;
