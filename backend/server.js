if (!globalThis.crypto) {
  globalThis.crypto = require('node:crypto').webcrypto;
}

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const swaggerJsDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
require('dotenv').config();

const Recipe = require('./models/Recipe');
const { seedDatabase } = require('./routes/db');

const app = express();

app.use(express.json());
app.use(cors());

// Swagger Конфигурација
const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'NutriTrack & Recipes REST API',
      version: '1.0.0',
      description: 'API документација за NutriTrack апликацијата'
    },
    servers: [{ url: process.env.RENDER_EXTERNAL_URL || 'http://localhost:5000' }]
  },
  apis: ['./routes/*.js']
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));
app.get('/api/swagger.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerDocs);
});

app.get('/', (req, res) => {
  res.send('NutriTrack REST API работи успешно! Документација: /api/docs');
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/recipes', require('./routes/recipes'));
app.use('/api/db', require('./routes/db'));

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nutritrack';

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('Успешна конекција со MongoDB базата!');
    const count = await Recipe.countDocuments();
    if (count === 0) {
      console.log('Базата е празна — се внесуваат почетните 15 рецепти и корисници...');
      await seedDatabase();
    }
    app.listen(PORT, () => {
      console.log(`Серверот работи на порта ${PORT}`);
      console.log(`Swagger Документација: http://localhost:${PORT}/api/docs`);
    });
  })
  .catch((err) => {
    console.error('Грешка при конекција со MongoDB:', err);
  });