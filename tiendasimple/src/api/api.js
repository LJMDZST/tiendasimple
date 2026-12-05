
export const getProductos = ( setProductos = ()=>{} ) => async () =>  {

    const API_PREFIX = import.meta.env.VITE_API_URL || '/api';


    fetch(`${API_PREFIX}/productos`)
        .then( response => response.json() )
        .then( data => {
            setProductos(data.productos);

            console.log('Productos obtenidos:', data.productos);
        })
        .catch( error => {
            console.error('Error al obtener los productos:', error);
        });

}