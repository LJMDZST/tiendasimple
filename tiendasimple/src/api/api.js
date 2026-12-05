
export const getProductos = ( setProductos = ()=>{} ) => async () =>  {

    const API_URL = import.meta.env.VITE_APP_API_URL || 'HTTP://localhost:3000';
    const API_PREFIX = import.meta.env.VITE_APP_API_PREFIX || '/api/v1';

    console.log('API_URL:', API_URL);
    console.log('API_PREFIX:', API_PREFIX);
    fetch(`${API_URL}${API_PREFIX}/productos`)
        .then( response => response.json() )
        .then( data => {
            setProductos(data.productos);

            console.log('Productos obtenidos:', data.productos);
        })
        .catch( error => {
            console.error('Error al obtener los productos:', error);
        });

}