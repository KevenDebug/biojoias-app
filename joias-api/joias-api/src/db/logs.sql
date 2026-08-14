-- Adicionar ao schema.sql (após a tabela usuarios)

CREATE TABLE logs (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES usuarios(id) ON DELETE SET NULL,
    acao VARCHAR(20) NOT NULL,   -- CREATE | UPDATE | DELETE
    recurso TEXT NOT NULL,       -- ex: "joia BIO-7291"
    criado_em TIMESTAMP DEFAULT NOW()
);
