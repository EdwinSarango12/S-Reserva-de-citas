import mongoose, { Schema, model } from 'mongoose';

const pacienteSchema = new Schema({
    cedula: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    nombres: {
        type: String,
        required: true,
        trim: true
    },
    telefono: {
        type: String,
        trim: true
    },
    correo: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    estado: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

export default model('Paciente', pacienteSchema);
