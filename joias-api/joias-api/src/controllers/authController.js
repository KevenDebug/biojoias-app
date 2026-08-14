const pool = require('../db/conexao');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../middlewares/authMiddleware');

// POST /auth/login
async function login(req, res) {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).json({ erro: 'Email e senha são obrigatórios.' });
    }

    try {
        const resultado = await pool.query(
            'SELECT * FROM usuarios WHERE email = $1 AND ativo = TRUE',
            [email]
        );

        if (resultado.rows.length === 0) {
            return res.status(401).json({ erro: 'Credenciais inválidas.' });
        }

        const usuario = resultado.rows[0];
        const senhaCorreta = await bcrypt.compare(senha, usuario.senha_hash);

        if (!senhaCorreta) {
            return res.status(401).json({ erro: 'Credenciais inválidas.' });
        }

        const token = jwt.sign(
            { id: usuario.id, nome: usuario.nome, email: usuario.email, role: usuario.role },
            JWT_SECRET,
            { expiresIn: '8h' }
        );

        return res.status(200).json({
            mensagem: 'Login realizado com sucesso!',
            token,
            usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email, role: usuario.role }
        });

    } catch (erro) {
        return res.status(500).json({ erro: erro.message });
    }
}

// POST /auth/registro (somente admin pode criar outros usuários)
async function registro(req, res) {
    const { nome, email, senha, role } = req.body;

    if (!nome || !email || !senha) {
        return res.status(400).json({ erro: 'Nome, email e senha são obrigatórios.' });
    }

    const rolePermitido = ['admin', 'artesao'].includes(role) ? role : 'artesao';

    try {
        const emailExiste = await pool.query('SELECT id FROM usuarios WHERE email = $1', [email]);
        if (emailExiste.rows.length > 0) {
            return res.status(409).json({ erro: 'Email já cadastrado.' });
        }

        const senha_hash = await bcrypt.hash(senha, 10);

        const resultado = await pool.query(
            'INSERT INTO usuarios (nome, email, senha_hash, role) VALUES ($1, $2, $3, $4) RETURNING id, nome, email, role',
            [nome, email, senha_hash, rolePermitido]
        );

        return res.status(201).json({
            mensagem: 'Usuário criado com sucesso!',
            usuario: resultado.rows[0]
        });

    } catch (erro) {
        return res.status(500).json({ erro: erro.message });
    }
}

// GET /auth/me — retorna dados do usuário logado
async function me(req, res) {
    try {
        const resultado = await pool.query(
            'SELECT id, nome, email, role, criado_em FROM usuarios WHERE id = $1',
            [req.usuario.id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({ erro: 'Usuário não encontrado.' });
        }

        return res.status(200).json({ usuario: resultado.rows[0] });
    } catch (erro) {
        return res.status(500).json({ erro: erro.message });
    }
}

module.exports = { login, registro, me };
