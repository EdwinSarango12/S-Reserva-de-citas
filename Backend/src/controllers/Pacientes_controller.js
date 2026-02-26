import Paciente from '../models/Paciente.js';

// Obtener todos los pacientes
export const obtenerPacientes = async (req, res) => {
    try {
        const pacientes = await Paciente.find({ estado: true }).sort({ createdAt: -1 });
        res.json({
            ok: true,
            msg: 'Pacientes obtenidos correctamente',
            data: pacientes
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al obtener pacientes'
        });
    }
};

// Obtener un paciente por ID
export const obtenerPacienteId = async (req, res) => {
    try {
        const { id } = req.params;
        const paciente = await Paciente.findById(id);

        if (!paciente) {
            return res.status(404).json({
                ok: false,
                msg: 'Paciente no encontrado'
            });
        }

        res.json({
            ok: true,
            msg: 'Paciente obtenido correctamente',
            data: paciente
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al obtener paciente'
        });
    }
};

// Crear paciente
export const crearPaciente = async (req, res) => {
    try {
        const { cedula, nombres, telefono, correo } = req.body;

        if (!cedula || !nombres || !correo) {
            return res.status(400).json({
                ok: false,
                msg: 'Cédula, nombres y correo son requeridos'
            });
        }

        // Verificar si la cédula ya existe
        const pacienteExistente = await Paciente.findOne({ cedula });
        if (pacienteExistente) {
            return res.status(400).json({
                ok: false,
                msg: 'La cédula ya está registrada'
            });
        }

        const paciente = new Paciente({
            cedula,
            nombres,
            telefono,
            correo
        });

        await paciente.save();
        res.status(201).json({
            ok: true,
            msg: 'Paciente creado correctamente',
            data: paciente
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al crear paciente'
        });
    }
};

// Actualizar paciente
export const actualizarPaciente = async (req, res) => {
    try {
        const { id } = req.params;
        const { cedula, nombres, telefono, correo } = req.body;

        if (!cedula || !nombres || !correo) {
            return res.status(400).json({
                ok: false,
                msg: 'Cédula, nombres y correo son requeridos'
            });
        }

        // Verificar si la cédula está disponible
        const pacienteExistente = await Paciente.findOne({ cedula, _id: { $ne: id } });
        if (pacienteExistente) {
            return res.status(400).json({
                ok: false,
                msg: 'La cédula ya está registrada'
            });
        }

        const paciente = await Paciente.findByIdAndUpdate(
            id,
            { cedula, nombres, telefono, correo },
            { new: true }
        );

        if (!paciente) {
            return res.status(404).json({
                ok: false,
                msg: 'Paciente no encontrado'
            });
        }

        res.json({
            ok: true,
            msg: 'Paciente actualizado correctamente',
            data: paciente
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al actualizar paciente'
        });
    }
};

// Eliminar paciente (soft delete)
export const eliminarPaciente = async (req, res) => {
    try {
        const { id } = req.params;

        const paciente = await Paciente.findByIdAndUpdate(
            id,
            { estado: false },
            { new: true }
        );

        if (!paciente) {
            return res.status(404).json({
                ok: false,
                msg: 'Paciente no encontrado'
            });
        }

        res.json({
            ok: true,
            msg: 'Paciente eliminado correctamente',
            data: paciente
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            msg: 'Error al eliminar paciente'
        });
    }
};
