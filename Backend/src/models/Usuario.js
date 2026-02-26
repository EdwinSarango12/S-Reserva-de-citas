import bcryptjs from 'bcryptjs';
import mongoose, { Schema, model } from 'mongoose';

const usuarioSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    nombre: {
        type: String,
        trim: true
    },
    rol: {
        type: String,
        enum: ['admin', 'usuario'],
        default: 'usuario'
    },
    token: {
        type: String,
        default: null
    }
}, {
    timestamps: true
});

// Hash password before saving
usuarioSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    
    try {
        const salt = await bcryptjs.genSalt(10);
        this.password = await bcryptjs.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Método para cifrar el password del usuario
usuarioSchema.methods.encrypPassword = async function(password) {
    const salt = await bcryptjs.genSalt(10);
    const passwordEncryp = await bcryptjs.hash(password, salt);
    return passwordEncryp;
};

// Método para verificar si el password ingresado es el mismo de la BDD
usuarioSchema.methods.matchPassword = async function(password) {
    const response = await bcryptjs.compare(password, this.password);
    return response;
};

// Método para crear un token
usuarioSchema.methods.crearToken = function() {
    const tokenGenerado = this.token = Math.random().toString(36).slice(2);
    return tokenGenerado;
};

export default model('Usuario', usuarioSchema);
