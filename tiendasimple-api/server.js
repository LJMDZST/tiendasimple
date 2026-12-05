const express = require('express');
const cors = require('cors');

const { getProductos } = require('./src/controllers/producto');

const API_PORT = process.env.API_PORT || 3000;

const API_PREFIX = process.env.API_PREFIX || '/api';

const WEB_ORIGIN = process.env.WEB_ORIGIN || 'http://localhost:8080';

const api = express();

api.use( cors({origin: WEB_ORIGIN})  );

api.use(express.json());

api.get(`${API_PREFIX}/health`, (req, res) => {
    res.json({ status: 'ok' });
});

api.get(`${API_PREFIX}/productos`, getProductos);

api.listen(API_PORT, () => {
    console.log(`API escuchando en el puerto ${API_PORT}`);
});