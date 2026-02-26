import Cita from '../models/Cita.js';

// Obtener todas las citas
export const obtenerCitas = async (req, res) => {
    try {
        const citas = await Cita.find()
            .populate('paciente', 'cedula nombres correo telefono')
            .populate('especialidad', 'nombre descripcion')
            .sort({ fecha: 1 });

        res.json({
            ok: true,
            msg: 'Citas obtenidas correctamente',
            data: citas
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al obtener citas'
        });
    }
};

// Obtener cita por ID
export const obtenerCitaId = async (req, res) => {
    try {
        const { id } = req.params;
        const cita = await Cita.findById(id)
            .populate('paciente')
            .populate('especialidad')
            .populate('createdBy', 'nombre email');

        if (!cita) {
            return res.status(404).json({
                ok: false,
                msg: 'Cita no encontrada'
            });
        }

        res.json({
            ok: true,
            msg: 'Cita obtenida correctamente',
            data: cita
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al obtener cita'
        });
    }
};

// Crear cita
export const crearCita = async (req, res) => {
    try {
        const { paciente, especialidad, fecha, hora, estado, nota } = req.body;

        if (!paciente || !especialidad || !fecha || !hora) {
            return res.status(400).json({
                ok: false,
                msg: 'Paciente, especialidad, fecha y hora son requeridos'
            });
        }

        // Verificar disponibilidad de horario
        const citaExistente = await Cita.findOne({
            especialidad,
            fecha: new Date(fecha),
            hora,
            estado: { $ne: 'Cancelada' }
        });

        if (citaExistente) {
            return res.status(400).json({
                ok: false,
                msg: 'La especialidad ya tiene una cita programada a esa hora'
            });
        }

        const cita = new Cita({
            paciente,
            especialidad,
            fecha: new Date(fecha),
            hora,
            estado: estado || 'Pendiente',
            nota
        });

        await cita.save();
        await cita.populate('paciente');
        await cita.populate('especialidad');

        res.status(201).json({
            ok: true,
            msg: 'Cita creada correctamente',
            data: cita
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear cita'
        });
    }
};

// Actualizar cita
export const actualizarCita = async (req, res) => {
    try {
        const { id } = req.params;
        const { paciente, especialidad, fecha, hora, estado, nota } = req.body;

        if (!paciente || !especialidad || !fecha || !hora) {
            return res.status(400).json({
                ok: false,
                msg: 'Paciente, especialidad, fecha y hora son requeridos'
            });
        }

        // Verificar disponibilidad de horario (excluyendo la cita actual)
        const citaExistente = await Cita.findOne({
            _id: { $ne: id },
            especialidad,
            fecha: new Date(fecha),
            hora,
            estado: { $ne: 'Cancelada' }
        });

        if (citaExistente) {
            return res.status(400).json({
                ok: false,
                msg: 'La especialidad ya tiene una cita programada a esa hora'
            });
        }

        const cita = await Cita.findByIdAndUpdate(
            id,
            {
                paciente,
                especialidad,
                fecha: new Date(fecha),
                hora,
                estado: estado || 'Pendiente',
                nota
            },
            { new: true }
        )
            .populate('paciente')
            .populate('especialidad');

        if (!cita) {
            return res.status(404).json({
                ok: false,
                msg: 'Cita no encontrada'
            });
        }

        res.json({
            ok: true,
            msg: 'Cita actualizada correctamente',
            data: cita
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al actualizar cita'
        });
    }
};

// Eliminar cita (cambiar estado a Cancelada)
export const eliminarCita = async (req, res) => {
    try {
        const { id } = req.params;

        const cita = await Cita.findByIdAndUpdate(
            id,
            { estado: 'Cancelada' },
            { new: true }
        )
            .populate('paciente')
            .populate('especialidad');

        if (!cita) {
            return res.status(404).json({
                ok: false,
                msg: 'Cita no encontrada'
            });
        }

        res.json({
            ok: true,
            msg: 'Cita cancelada correctamente',
            data: cita
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al eliminar cita'
        });
    }
};

// Obtener citas por paciente
export const obtenerCitasPorPaciente = async (req, res) => {
    try {
        const { pacienteId } = req.params;

        const citas = await Cita.find({ paciente: pacienteId })
            .populate('especialidad', 'nombre descripcion')
            .sort({ fecha: 1 });

        res.json({
            ok: true,
            msg: 'Citas obtenidas correctamente',
            data: citas
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al obtener citas'
        });
    }
};

// Obtener citas por especialidad
export const obtenerCitasPorEspecialidad = async (req, res) => {
    try {
        const { especialidadId } = req.params;

        const citas = await Cita.find({ especialidad: especialidadId })
            .populate('paciente', 'cedula nombres correo')
            .sort({ fecha: 1 });

        res.json({
            ok: true,
            msg: 'Citas obtenidas correctamente',
            data: citas
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al obtener citas'
        });
    }
};
