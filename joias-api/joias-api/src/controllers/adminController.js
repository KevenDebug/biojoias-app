const pool = require('../db/conexao');

// GET /admin/usuarios
async function listarUsuarios(req, res) {
  try {
    const resultado = await pool.query(
      'SELECT id, nome, email, role, ativo, criado_em FROM usuarios ORDER BY criado_em DESC'
    );
    return res.status(200).json({ usuarios: resultado.rows });
  } catch (erro) {
    return res.status(500).json({ erro: erro.message });
  }
}

// PUT /admin/usuarios/:id
async function atualizarUsuario(req, res) {
  const { id } = req.params;
  const { nome, ativo } = req.body;
  try {
    const resultado = await pool.query(
      `UPDATE usuarios SET
        nome  = COALESCE($1, nome),
        ativo = COALESCE($2, ativo)
       WHERE id = $3 RETURNING id, nome, email, role, ativo`,
      [nome ?? null, ativo ?? null, id]
    );
    if (resultado.rows.length === 0)
      return res.status(404).json({ erro: 'Usuário não encontrado.' });
    return res.status(200).json({ usuario: resultado.rows[0] });
  } catch (erro) {
    return res.status(500).json({ erro: erro.message });
  }
}

// GET /admin/logs
async function listarLogs(req, res) {
  try {
    const resultado = await pool.query(
      `SELECT l.id, l.acao, l.recurso, l.criado_em, u.email AS usuario
       FROM logs l
       LEFT JOIN usuarios u ON u.id = l.usuario_id
       ORDER BY l.criado_em DESC
       LIMIT 100`
    );
    return res.status(200).json({ logs: resultado.rows });
  } catch (erro) {
    return res.status(500).json({ erro: erro.message });
  }
}

module.exports = { listarUsuarios, atualizarUsuario, listarLogs };
