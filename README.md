# Cesarino Biojoias — Sistema de Rastreabilidade

Sistema completo de rastreabilidade digital para biojoias artesanais, garantindo transparência desde a origem da matéria-prima até a entrega ao cliente.

---

##  Sobre o Projeto

A **Cesarino Biojoias** é uma marca que produz joias sustentáveis a partir de sementes de Jarina e prata reciclada, em parceria com comunidades extrativistas da Amazônia.

Este sistema permite que qualquer pessoa rastreie a joia pelo seu **código único** e visualize:

- A **origem** da matéria-prima com coordenadas GPS no mapa
- O **artesão** responsável pela peça
- O **histórico imutável** de todas as etapas de produção
- O **impacto ambiental positivo** gerado pela peça

---

##  Arquitetura do Projeto

```
biojoias-app/
├── backend/          ← API REST em Node.js + PostgreSQL
└── frontend/         ← Interface em React + TypeScript + Vite
```

### Tecnologias utilizadas

| Camada | Tecnologia |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui |
| Backend | Node.js, Express |
| Banco de dados | PostgreSQL 15 |
| Infraestrutura | Docker, Docker Compose |
| Mapa | Leaflet + OpenStreetMap |
| Animações | Framer Motion |

---

## Pré-requisitos

Antes de rodar o projeto, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) v18 ou superior
- [Docker](https://www.docker.com/) e Docker Compose
- Git

---

##  Como rodar o projeto

### 1. Clone o repositório

```bash
git clone https://github.com/KevenDebug/biojoias-app
cd biojoias-app
```

### 2. Suba o banco de dados

```bash
cd backend
docker-compose up -d
```

Aguarde o container iniciar. Na primeira execução, o banco já cria as tabelas e insere dados de exemplo automaticamente.

### 3. Inicie o backend

```bash
npm install
npm run dev
```

API disponível em: `http://localhost:3000`

### 4. Inicie o frontend (novo terminal)

```bash
cd ../frontend
npm install
npm run dev
```

Interface disponível em: `http://localhost:8080`

---

## Estrutura do Backend

```
backend/
├── docker-compose.yml         ← Sobe o PostgreSQL
├── package.json
└── src/
    ├── app.js                 ← Ponto de entrada da API
    ├── db/
    │   ├── conexao.js         ← Pool de conexões
    │   └── schema.sql         ← Criação das tabelas
    ├── routes/
    │   └── joias.js           ← Definição das rotas
    ├── controllers/
    │   └── joiasController.js ← Lógica de negócio
    ├── utils/
    │   └── gerador.js         ← Gerador de código único
    └── public/
        └── mapa-joias.html    ← Visualizador de mapa
```

---

## Rotas da API

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/` | Status da API |
| `GET` | `/joias` | Lista todas as joias |
| `GET` | `/joias/:codigo` | Retorna árvore completa da joia |
| `POST` | `/joias` | Cadastra nova joia com identidade digital |
| `POST` | `/joias/:codigo/historico` | Adiciona etapa ao histórico |
| `GET` | `/mapa` | Interface visual com mapa |
| `GET` | `/mapa?codigo=BIO-001` | Abre mapa direto na joia |

### Exemplo de resposta — `GET /joias/BIO-001`

```json
{
  "joia": {
    "codigo": "BIO-001",
    "nome": "Colar Floresta Viva",
    "artesao": "Mestre João Ribeiro",
    "origem": "Reserva Extrativista do Tapajós, PA",
    "criado_em": "2026-01-15T10:30:00Z"
  },
  "metadados": [
    {
      "tipo": "foto_materia_prima",
      "latitude": -3.4168,
      "longitude": -55.0122,
      "descricao": "Sementes de Jarina coletadas na reserva"
    }
  ],
  "historico": [
    { "etapa": "Cadastro", "descricao": "Identidade digital criada.", "registrado_em": "2026-01-15T10:30:00Z" },
    { "etapa": "Coleta", "descricao": "Sementes coletadas de forma sustentável.", "registrado_em": "2026-01-16T08:00:00Z" },
    { "etapa": "Lapidação", "descricao": "Peça esculpida à mão.", "registrado_em": "2026-01-20T14:00:00Z" }
  ]
}
```

---

## Banco de Dados

O sistema possui 3 tabelas principais:

**`joias`** — Registro principal com identidade digital única
**`metadados`** — Fotos e coordenadas GPS vinculadas à joia
**`historico_joias`** — Histórico imutável (append-only). Possui triggers que **bloqueiam UPDATE e DELETE**, garantindo que nenhuma etapa possa ser apagada ou alterada.

---

## Visualizador de Mapa

Ao clicar em **Rastrear** no site, o sistema abre uma nova aba com o visualizador de mapa em:

```
http://localhost:3000/mapa?codigo=BIO-001
```

A página exibe:
- Marcadores dourados com os pontos GPS da joia
- Painel com todos os dados e histórico
- Timeline de etapas de produção

---

## 🧪 Testando a API

Com o backend rodando, você pode testar pelo terminal:

```bash
# Listar todas as joias
curl http://localhost:3000/joias

# Buscar uma joia específica
curl http://localhost:3000/joias/BIO-001

# Criar nova joia
curl -X POST http://localhost:3000/joias \
  -H "Content-Type: application/json" \
  -d '{"nome": "Pulseira Eco", "artesao": "João Silva", "origem": "Belém, PA"}'

# Adicionar etapa ao histórico
curl -X POST http://localhost:3000/joias/BIO-001/historico \
  -H "Content-Type: application/json" \
  -d '{"etapa": "Polimento", "descricao": "Acabamento final", "responsavel": "João Silva"}'
```

---

## Encerrando o projeto

```bash
# Parar o servidor Node (Ctrl+C no terminal)

# Parar o banco de dados
cd backend
docker-compose down

# Parar e apagar os dados (reset completo)
docker-compose down -v
```

---

## Equipe

| Função | Responsabilidade |
|---|---|
| Backend & Dados | API REST, banco de dados, gerador de identidade digital, mapa |
| Frontend | Interface React, design, componentes visuais |

---

## Licença

Este projeto foi desenvolvido para fins acadêmicos.

