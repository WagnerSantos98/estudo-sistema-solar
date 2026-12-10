const express = require('express');
const cors = require('cors');
const config = require('./src/config/config');
const planetsRoutes = require('./src/routes/planetRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas
app.use('/api', planetsRoutes);

// Rota de status
app.get('/', (req, res) => {
  res.json({ status: 'ok', apiBaseUrl: config.apiBaseUrl, apiKeyConfigured: Boolean(config.apiKey) });
});

// Em ambiente local sobe o servidor; na Vercel o app é importado como função
if (require.main === module) {
  app.listen(config.port, () => {
    console.log(`Servidor rodando na porta ${config.port}`);
  });
}

// Exportação para a Vercel
module.exports = app;
