
import { useState } from 'react';

import CardProducto from '../../components/card/CardProducto';

import mockCatalogo from  '../../../mock/mockCatalogo.json';

import './Catalogo.css';

const Catalogo = (  ) => {

    const [catalogo, setCatalogo] = useState(mockCatalogo.mockCatalogo);

    return ( 
        <main className="catalogo">
            {
                catalogo.map( libro => <CardProducto key={libro.id} {...libro} /> )
            }
        </main>
     );
}
 
export default Catalogo;