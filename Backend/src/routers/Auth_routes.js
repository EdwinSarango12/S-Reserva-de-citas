import express from 'express';
import {
    login,
    verificarToken
} from '../controllers/Login_controller.js';

const router = express.Router();

router.post('/login', login);
router.get('/verificar', verificarToken);

export default router;
