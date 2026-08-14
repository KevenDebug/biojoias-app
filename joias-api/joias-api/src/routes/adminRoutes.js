const express = require('express');
const router = express.Router();
const { listarUsuarios, atualizarUsuario, listarLogs } = require('../controllers/adminController');
const { autenticar, autorizar } = require('../middlewares/authMiddleware');

// Todas as rotas exigem token de admin
router.use(autenticar, autorizar('admin'));

router.get('/usuarios',         listarUsuarios);
router.put('/usuarios/:id',     atualizarUsuario);
router.get('/logs',             listarLogs);

module.exports = router;
