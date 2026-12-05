import { productos } from "../data/productos.js";

/**
 * Obtiene todos los productos del listado de productos.
 * @returns {Array} Un arreglo de productos.
 */
export const findAllProductos = ()=>{
    return productos.map(producto => {
        return {
            id: producto.id,
            descBreve: producto.descBreve,
            descCompleta: producto.descCompleta,
            precio: producto.precio,
            urlImagen: producto.urlImagen,
            categorias: producto.categorias.map(categoria => categoria)
        }
    })  ;
}