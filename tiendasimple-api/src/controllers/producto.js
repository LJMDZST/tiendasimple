
import { findAllProductos } from '../repositories/producto.js';


/**
 * Controlador para manejar las solicitudes relacionadas con los productos.
 * @module controllers/producto
 */
export const getProductos = (req, res) => {
    //  TODO llamar a la función del repositorio para obtener los productos
    res.json({ productos: findAllProductos() });
}