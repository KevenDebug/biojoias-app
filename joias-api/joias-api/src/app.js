// src/app.js
// Ponto de entrada da aplicação.
// Configura o Express e registra as rotas.

const express = require('express');
const path    = require('path');
const cors    = require('cors');
const app     = express();

// Permite que a API receba e envie dados no formato JSON
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, '../public')));

// Registra as rotas de joias no caminho /joias
// Todas as rotas do arquivo joias.js ficam acessíveis em /joias/...
const rotasJoias = require('./routes/joias');
app.use('/joias', rotasJoias);

// mapa da joia
app.get('/mapa', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/mapa-joias.html'));
});

// Rota raiz: só para confirmar que a API está no ar
app.get('/', (req, res) => {
    res.json({
        mensagem: 'API de Rastreabilidade de Joias está funcionando!',
        versao:   '1.0.0',
        rotas: {
            'GET  /joias':                    'Lista todas as joias',
            'GET  /joias/:codigo':            'Busca a árvore completa de uma joia',
            'POST /joias':                    'Cria uma nova joia',
            'POST /joias/:codigo/historico':  'Adiciona etapa ao histórico',
        }
    });
});

// Inicia o servidor na porta 3000
const PORTA = process.env.PORT || 3000;
app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
});

module.exports = app;

// Serve a página do mapa
app.get('/mapa', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/mapa-joias.html'));
});

app.use(express.static(path.join(__dirname, '../public')));