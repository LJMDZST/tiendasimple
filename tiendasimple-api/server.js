const express = require('express');
const cors = require('cors');

const productoControllers = require('./src/controllers/producto');

const API_PORT = process.env.API_PORT || 3000;

const API_PREFIX = process.env.API_PREFIX || '/api';

const WEB_ORIGIN = process.env.WEB_ORIGIN || 'http://localhost:8080';

/** instancia de express */
const api = express();

/** Middleware para habilitar CORS */
api.use( cors({origin: WEB_ORIGIN})  );

/** Middleware para parsear el cuerpo de las solicitudes como JSON */
api.use(express.json());


/** Verificación de estado de la API REST */
api.get(`${API_PREFIX}/health`, (req, res) => {
    res.json({ status: 'ok' });
});

/** Endpoint GET /productos -> Listado de Producto */
api.get(`${API_PREFIX}/productos`, productoControllers.getProductos);

/** Iniciar el servidor en el puerto API_PORT */
api.listen(API_PORT, () => {
    console.log(`API escuchando en el puerto ${API_PORT}`);
});