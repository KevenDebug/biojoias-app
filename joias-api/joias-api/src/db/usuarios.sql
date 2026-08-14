-- Adicionar ao schema.sql existente

CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    senha_hash TEXT NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'artesao' CHECK (role IN ('admin', 'artesao')),
    ativo BOOLEAN DEFAULT TRUE,
    criado_em TIMESTAMP DEFAULT NOW()
);

-- Vincular artesão ao usuário (opcional, para bio/foto de perfil)
ALTER TABLE joias ADD COLUMN IF NOT EXISTS usuario_id INTEGER REFERENCES usuarios(id);

-- Usuário admin padrão (senha: admin123 — troque em produção!)
INSERT INTO usuarios (nome, email, senha_hash, role)
VALUES (
    'Administrador',
    'admin@biojoias.com',
    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uXXXXXXXX', -- bcrypt de "admin123"
    'admin'
);
