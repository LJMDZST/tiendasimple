import { useState } from 'react';

import { useEffect } from 'react';

import CardProducto from '../../components/card/CardProducto';

// import mockCatalogo from  '../../../mock/mockCatalogo.json';

// import useLocalStorage from '../../storage/useLocalStorage';

import * as api from '../../api/api';

import './Catalogo.css';
const Catalogo = (  ) => {

    
//    const {getCatalogo} = useLocalStorage();

    const [catalogo, setCatalogo] = useState(null);

    useEffect(()=>{

        api.getProductos( setCatalogo )();

    },[]);

    return ( 
        <main className="catalogo">
            {
                catalogo && catalogo.map( libro => <CardProducto key={`prod-${libro.id}`} {...libro} /> )
            }
            {
                !catalogo && <p>Cargando productos...</p>
            }
        </main>
     );
}
 
export default Catalogo;