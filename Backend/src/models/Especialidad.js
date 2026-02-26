import mongoose, { Schema, model } from 'mongoose';

const especialidadSchema = new Schema({
    nombre: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    descripcion: {
        type: String,
        trim: true
    },
    estado: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

export default model('Especialidad', especialidadSchema);
