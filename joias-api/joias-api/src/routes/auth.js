const express = require('express');
const router = express.Router();
const { login, registro, me } = require('../controllers/authController');
const { autenticar, autorizar } = require('../middlewares/authMiddleware');

// Pública — qualquer um pode fazer login
router.post('/login', login);

// Protegida — somente admin pode criar usuários
router.post('/registro', autenticar, autorizar('admin'), registro);

// Protegida — retorna dados do usuário logado
router.get('/me', autenticar, me);

module.exports = router;
