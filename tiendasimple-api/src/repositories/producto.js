
const productos = require('../data/productos.js');


/**
 * Obtiene todos los productos del listado de productos.
 * @returns {Array} Un arreglo de productos.
 */
export const findAllProductos = ()=>{
    return productos.productos;
}