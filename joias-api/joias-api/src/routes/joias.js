const express = require('express');
const router = express.Router();
const { buscarPorCodigo, criarJoia, adicionarHistorico, listarJoias } = require('../controllers/joiasController');
const { autenticar, autorizar } = require('../middlewares/authMiddleware');

// Públicas
router.get('/', listarJoias);
router.get('/:codigo', buscarPorCodigo);

// Artesão + Admin
router.post('/', autenticar, autorizar('artesao', 'admin'), criarJoia);
router.post('/:codigo/historico', autenticar, autorizar('artesao', 'admin'), adicionarHistorico);

// Só Admin
router.delete('/:codigo', autenticar, autorizar('admin'), async (req, res) => {
    const pool = require('../db/conexao');
    const { codigo } = req.params;
    try {
        const joia = await pool.query('SELECT id FROM joias WHERE codigo = $1', [codigo]);
        if (joia.rows.length === 0) return res.status(404).json({ erro: 'Joia não encontrada.' });
        const id = joia.rows[0].id;
        await pool.query('DELETE FROM metadados WHERE joia_id = $1', [id]);
        await pool.query('DELETE FROM historico_joias WHERE joia_id = $1', [id]);
        await pool.query('DELETE FROM joias WHERE id = $1', [id]);
        return res.status(200).json({ mensagem: 'Joia removida.' });
    } catch (erro) {
        return res.status(500).json({ erro: erro.message });
    }
});

module.exports = router;