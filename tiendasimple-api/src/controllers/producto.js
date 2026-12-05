
const repositorio = require('../repositories/producto.js');


/**
 * Controlador para manejar las solicitudes relacionadas con los productos.
 * @module controllers/producto
 */
const getProductos = (req, res) => {
    //  TODO llamar a la función del repositorio para obtener los productos
    res.json({ productos: repositorio.findAllProductos() });
}