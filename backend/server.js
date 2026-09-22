const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware за работа со JSON и CORS
app.use(express.json());
app.use(cors());

// Тест рута
app.get('/', (req, res) => {
    res.send('NutriTrack REST API работи успешно!');
});

// Регистрирање на рутите
app.use('/api/auth', require('./routes/auth'));
app.use('/api/recipes', require('./routes/recipes'));

// Конекција со MongoDB и стартување на серверот
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nutritrack';

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log(' Успешна конекција со MongoDB базата!');
        app.listen(PORT, () => {
            console.log(` Серверот работи на порта ${PORT}`);
        });
    })
    .catch((err) => {
        console.error(' Грешка при конекција со MongoDB:', err);
    });