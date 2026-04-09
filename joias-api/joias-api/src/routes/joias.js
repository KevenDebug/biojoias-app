const express = require('express');
const router  = express.Router();
const { buscarPorCodigo, criarJoia, adicionarHistorico, listarJoias } = require('../controllers/joiasController');

router.get('/', listarJoias);
router.get('/:codigo', buscarPorCodigo);
router.post('/', criarJoia);
router.post('/:codigo/historico', adicionarHistorico);

module.exports = router;
