const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// ─── Rotas ────────────────────────────────────────────────────
const authRoutes  = require('./routes/auth');
const joiasRoutes = require('./routes/joias');
const adminRoutes = require('./routes/admin'); // próximo passo

app.use('/auth',  authRoutes);
app.use('/joias', joiasRoutes);
app.use('/admin', adminRoutes);

// ─── Status da API ────────────────────────────────────────────
app.get('/', (req, res) => {
    res.json({ status: 'Biojoias API rodando!', versao: '2.0.0' });
});

// ─── Rota do mapa (pública) ───────────────────────────────────
app.get('/mapa', (req, res) => {
    res.sendFile('mapa-joias.html', { root: './public' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));

module.exports = app;
