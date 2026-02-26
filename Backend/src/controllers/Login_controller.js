import Usuario from '../models/Usuario.js';
import jwt from 'jsonwebtoken';

// Login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                ok: false,
                message: 'Email y contraseña son requeridos'
            });
        }

        // Buscar usuario
        const usuario = await Usuario.findOne({ email });

        if (!usuario) {
            return res.status(401).json({
                ok: false,
                message: 'Usuario o contraseña incorrectos'
            });
        }

        // Verificar contraseña
        const esValido = await usuario.matchPassword(password);

        if (!esValido) {
            return res.status(401).json({
                ok: false,
                message: 'Usuario o contraseña incorrectos'
            });
        }

        // Generar token
        const token = jwt.sign(
            { id: usuario._id, email: usuario.email, nombre: usuario.nombre },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            ok: true,
            message: 'Inicio de sesión exitoso',
            user: {
                id: usuario._id,
                name: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol
            },
            token
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            message: 'Error al iniciar sesión'
        });
    }
};

// Verificar token
const verificarToken = async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({
                ok: false,
                message: 'Token no proporcionado'
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        res.json({
            ok: true,
            user: decoded
        });
    } catch (error) {
        console.error(error);
        res.status(401).json({
            ok: false,
            message: 'Token inválido o expirado'
        });
    }
};

export { login, verificarToken };
