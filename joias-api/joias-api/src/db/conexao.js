const { Pool } = require('pg');

const pool = new Pool({
    host:     process.env.DB_HOST     || 'localhost',
    port:     process.env.DB_PORT     || 5433,
    database: process.env.DB_NAME     || 'joias_db',
    user:     process.env.DB_USER     || 'admin',
    password: process.env.DB_PASSWORD || 'senha123',
});

pool.connect((err, client, release) => {
    if (err) {
        console.error('Erro ao conectar no banco:', err.message);
    } else {
        console.log('Banco de dados conectado!');
        release();
    }
});

module.exports = pool;
