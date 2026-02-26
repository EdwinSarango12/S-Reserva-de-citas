import Especialidad from '../models/Especialidad.js';

// Obtener todas las especialidades
export const obtenerEspecialidades = async (req, res) => {
    try {
        const especialidades = await Especialidad.find({ estado: true }).sort({ createdAt: -1 });
        res.json({
            ok: true,
            msg: 'Especialidades obtenidas correctamente',
            data: especialidades
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al obtener especialidades'
        });
    }
};

// Obtener especialidad por ID
export const obtenerEspecialidadId = async (req, res) => {
    try {
        const { id } = req.params;
        const especialidad = await Especialidad.findById(id);

        if (!especialidad) {
            return res.status(404).json({
                ok: false,
                msg: 'Especialidad no encontrada'
            });
        }

        res.json({
            ok: true,
            msg: 'Especialidad obtenida correctamente',
            data: especialidad
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al obtener especialidad'
        });
    }
};

// Crear especialidad
export const crearEspecialidad = async (req, res) => {
    try {
        const { nombre, descripcion } = req.body;

        if (!nombre) {
            return res.status(400).json({
                ok: false,
                msg: 'El nombre es requerido'
            });
        }

        // Verificar si ya existe
        const especialidadExistente = await Especialidad.findOne({ nombre });
        if (especialidadExistente) {
            return res.status(400).json({
                ok: false,
                msg: 'La especialidad ya existe'
            });
        }

        const especialidad = new Especialidad({ nombre, descripcion });
        await especialidad.save();

        res.status(201).json({
            ok: true,
            msg: 'Especialidad creada correctamente',
            data: especialidad
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear especialidad'
        });
    }
};

// Actualizar especialidad
export const actualizarEspecialidad = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion } = req.body;

        if (!nombre) {
            return res.status(400).json({
                ok: false,
                msg: 'El nombre es requerido'
            });
        }

        // Verificar si el nombre está disponible
        const especialidadExistente = await Especialidad.findOne({ nombre, _id: { $ne: id } });
        if (especialidadExistente) {
            return res.status(400).json({
                ok: false,
                msg: 'La especialidad ya existe'
            });
        }

        const especialidad = await Especialidad.findByIdAndUpdate(
            id,
            { nombre, descripcion },
            { new: true }
        );

        if (!especialidad) {
            return res.status(404).json({
                ok: false,
                msg: 'Especialidad no encontrada'
            });
        }

        res.json({
            ok: true,
            msg: 'Especialidad actualizada correctamente',
            data: especialidad
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al actualizar especialidad'
        });
    }
};

// Eliminar especialidad (soft delete)
export const eliminarEspecialidad = async (req, res) => {
    try {
        const { id } = req.params;

        const especialidad = await Especialidad.findByIdAndUpdate(
            id,
            { estado: false },
            { new: true }
        );

        if (!especialidad) {
            return res.status(404).json({
                ok: false,
                msg: 'Especialidad no encontrada'
            });
        }

        res.json({
            ok: true,
            msg: 'Especialidad eliminada correctamente',
            data: especialidad
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al eliminar especialidad'
        });
    }
};
