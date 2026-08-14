const pool = require('../db/conexao');

// Use este middleware APÓS rotas que modificam dados
// Exemplo: router.post('/', autenticar, criarJoia, registrarLog('CREATE', 'joia'))

function registrarLog(acao, recurso) {
  return async (req, res, next) => {
    try {
      const usuarioId = req.usuario?.id ?? null;
      const recursoFinal = typeof recurso === 'function' ? recurso(req, res) : recurso;
      await pool.query(
        'INSERT INTO logs (usuario_id, acao, recurso) VALUES ($1, $2, $3)',
        [usuarioId, acao, recursoFinal]
      );
    } catch (_) {
      // Log não bloqueia a requisição
    }
    next();
  };
}

module.exports = { registrarLog };
