const pool = require('../db/conexao');

function gerarCodigo() {
    const caracteres = 'ABCDEFGHJKLMNPQRSTUVWXYZ123456789';
    let codigo = 'JOI-';
    for (let i = 0; i < 6; i++) {
        codigo += caracteres[Math.floor(Math.random() * caracteres.length)];
    }
    return codigo;
}

async function gerarCodigoUnico() {
    let tentativas = 0;
    while (tentativas < 10) {
        const codigo = gerarCodigo();
        const resultado = await pool.query('SELECT id FROM joias WHERE codigo = $1', [codigo]);
        if (resultado.rows.length === 0) return codigo;
        tentativas++;
    }
    throw new Error('Não foi possível gerar um código único.');
}

module.exports = { gerarCodigoUnico };
