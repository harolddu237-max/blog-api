const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const articlesRouter = require('./routes/articles');

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Documentation Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/api/articles', articlesRouter);

// Route de base
app.get('/', (req, res) => {
  res.json({
    message: 'Bienvenue sur Blog API 🎉',
    documentation: 'http://localhost:3000/api-docs'
  });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
  console.log(`📚 Documentation Swagger : http://localhost:${PORT}/api-docs`);
});