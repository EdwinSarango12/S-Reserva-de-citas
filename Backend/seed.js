import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Usuario from './src/models/Usuario.js';
import Paciente from './src/models/Paciente.js';
import Especialidad from './src/models/Especialidad.js';
import connection from './src/database.js';

dotenv.config();

const seedDatabase = async () => {
    try {
        await connection();

        // Limpiar colecciones existentes
        await Usuario.deleteMany({});
        await Paciente.deleteMany({});
        await Especialidad.deleteMany({});

        console.log('✓ Base de datos limpiada');

        // Crear usuario administrador
        const usuarioAdmin = new Usuario({
            email: 'admin@gmail.com',
            password: '123456',
            nombre: 'Administrador',
            rol: 'admin'
        });
        await usuarioAdmin.save();
        console.log('Usuario administrador creado');

        console.log('\n Base de datos inicializada correctamente');
        process.exit(0);

    } catch (error) {
        console.error('❌ Error al inicializar la base de datos:', error);
        process.exit(1);
    }
};

seedDatabase();
