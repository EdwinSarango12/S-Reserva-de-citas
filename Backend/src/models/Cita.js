import mongoose, { Schema, model } from 'mongoose';

const citaSchema = new Schema({
    paciente: {
        type: Schema.Types.ObjectId,
        ref: 'Paciente',
        required: true
    },
    especialidad: {
        type: Schema.Types.ObjectId,
        ref: 'Especialidad',
        required: true
    },
    fecha: {
        type: Date,
        required: true
    },
    hora: {
        type: String,
        required: true
    },
    estado: {
        type: String,
        enum: ['Pendiente', 'Confirmada', 'Atendida', 'Cancelada'],
        default: 'Pendiente'
    },
    nota: {
        type: String,
        trim: true
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: 'Usuario'
    }
}, {
    timestamps: true
});

// Índices para búsquedas rápidas
citaSchema.index({ paciente: 1, fecha: 1, hora: 1 });
citaSchema.index({ especialidad: 1, fecha: 1 });

export default model('Cita', citaSchema);
