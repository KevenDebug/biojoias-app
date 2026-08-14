const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'biojoias_secret_troque_em_producao';

// Verifica se o token JWT é válido
function autenticar(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ erro: 'Token não fornecido.' });
    }

    try {
        const payload = jwt.verify(token, JWT_SECRET);
        req.usuario = payload; // { id, nome, email, role }
        next();
    } catch (erro) {
        return res.status(403).json({ erro: 'Token inválido ou expirado.' });
    }
}

// Verifica se o usuário tem o role exigido
function autorizar(...rolesPermitidos) {
    return (req, res, next) => {
        if (!req.usuario) {
            return res.status(401).json({ erro: 'Não autenticado.' });
        }

        if (!rolesPermitidos.includes(req.usuario.role)) {
            return res.status(403).json({
                erro: `Acesso negado. Requer perfil: ${rolesPermitidos.join(' ou ')}.`
            });
        }

        next();
    };
}

module.exports = { autenticar, autorizar, JWT_SECRET };
