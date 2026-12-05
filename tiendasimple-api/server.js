import express from 'express';
import cors from 'cors';

import { getProductos } from './src/controllers/producto.js';

const API_PORT = process.env.API_PORT || 3000;

const API_PREFIX = process.env.API_PREFIX || '/api';

const WEB_ORIGIN = process.env.WEB_ORIGIN || 'http://localhost:8080';

console.log(`API_PORT: ${API_PORT}`);
console.log(`API_PREFIX: ${API_PREFIX}`);
console.log(`WEB_ORIGIN: ${WEB_ORIGIN}`);

/** instancia de express */
const api = express();

/** Middleware para parsear el cuerpo de las solicitudes como JSON */
api.use(express.json());


/** Middleware para habilitar CORS */
api.use( cors({origin: WEB_ORIGIN})  );


api.all(`${API_PREFIX}`, (req, res, next) => {
    console.log(`${req.method.toUpperCase()} - ${req.originalUrl}`)

    next();
});

/** Verificación de estado de la API REST */
api.get(`${API_PREFIX}/health`, (req, res) => {
    res.json({ status: 'ok' });
});

/** Endpoint GET /productos -> Listado de Producto */
api.get(`${API_PREFIX}/productos`, getProductos);

/** Iniciar el servidor en el puerto API_PORT */
api.listen(API_PORT, () => {
    console.log(`API escuchando en el puerto ${API_PORT}`);
});