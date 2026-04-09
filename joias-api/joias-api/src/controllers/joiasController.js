const pool = require('../db/conexao');
const { gerarCodigoUnico } = require('../utils/gerador');

async function buscarPorCodigo(req, res) {
    const { codigo } = req.params;
    try {
        const resultadoJoia = await pool.query('SELECT * FROM joias WHERE codigo = $1', [codigo]);
        if (resultadoJoia.rows.length === 0) return res.status(404).json({ erro: `Joia "${codigo}" não encontrada.` });
        const joia = resultadoJoia.rows[0];
        const historico  = await pool.query('SELECT * FROM historico_joias WHERE joia_id = $1 ORDER BY registrado_em ASC', [joia.id]);
        const metadados  = await pool.query('SELECT * FROM metadados WHERE joia_id = $1 ORDER BY criado_em ASC', [joia.id]);
        return res.status(200).json({ joia, metadados: metadados.rows, historico: historico.rows });
    } catch (erro) {
        return res.status(500).json({ erro: erro.message });
    }
}

async function criarJoia(req, res) {
    const { nome, artesao, origem, metadados } = req.body;
    if (!nome || !artesao || !origem) return res.status(400).json({ erro: 'Campos nome, artesao e origem são obrigatórios.' });
    try {
        const codigo = await gerarCodigoUnico();
        const resultado = await pool.query(
            'INSERT INTO joias (codigo, nome, artesao, origem) VALUES ($1, $2, $3, $4) RETURNING *',
            [codigo, nome, artesao, origem]
        );
        const novaJoia = resultado.rows[0];
        if (metadados && Array.isArray(metadados)) {
            for (const meta of metadados) {
                await pool.query(
                    'INSERT INTO metadados (joia_id, tipo, url_foto, latitude, longitude, descricao) VALUES ($1, $2, $3, $4, $5, $6)',
                    [novaJoia.id, meta.tipo || 'sem_tipo', meta.url_foto || null, meta.latitude || null, meta.longitude || null, meta.descricao || null]
                );
            }
        }
        await pool.query(
            'INSERT INTO historico_joias (joia_id, etapa, descricao, responsavel) VALUES ($1, $2, $3, $4)',
            [novaJoia.id, 'Cadastro', 'Identidade digital criada.', artesao]
        );
        return res.status(201).json({ mensagem: 'Joia criada!', codigo: novaJoia.codigo, joia: novaJoia });
    } catch (erro) {
        return res.status(500).json({ erro: erro.message });
    }
}

async function adicionarHistorico(req, res) {
    const { codigo } = req.params;
    const { etapa, descricao, responsavel } = req.body;
    if (!etapa) return res.status(400).json({ erro: 'Campo etapa é obrigatório.' });
    try {
        const resultadoJoia = await pool.query('SELECT id FROM joias WHERE codigo = $1', [codigo]);
        if (resultadoJoia.rows.length === 0) return res.status(404).json({ erro: `Joia "${codigo}" não encontrada.` });
        const resultado = await pool.query(
            'INSERT INTO historico_joias (joia_id, etapa, descricao, responsavel) VALUES ($1, $2, $3, $4) RETURNING *',
            [resultadoJoia.rows[0].id, etapa, descricao || null, responsavel || null]
        );
        return res.status(201).json({ mensagem: 'Etapa adicionada!', registro: resultado.rows[0] });
    } catch (erro) {
        return res.status(500).json({ erro: erro.message });
    }
}

async function listarJoias(req, res) {
    try {
        const resultado = await pool.query('SELECT codigo, nome, artesao, origem, criado_em FROM joias ORDER BY criado_em DESC');
        return res.status(200).json({ total: resultado.rows.length, joias: resultado.rows });
    } catch (erro) {
        return res.status(500).json({ erro: erro.message });
    }
}

module.exports = { buscarPorCodigo, criarJoia, adicionarHistorico, listarJoias };
