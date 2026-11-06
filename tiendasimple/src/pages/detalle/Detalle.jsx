import { useState } from "react";
import Categoria from "../../components/categoria/Categoria";
import mockCatalogo from '../../../mock/mockCatalogo.json'
import './Detalle.css';

const Detalle = () => {
    const [detalle,setDetalle] = useState(mockCatalogo.mockCatalogo[0]);

    return ( 
        <main className="detalle">
            <section id="sec1">
                <div className="imagen-container">
                    <img src={detalle.urlImagen} alt="Imagen de producto" />
                </div>
                <p id="id-producto">ID: 00000{detalle.id}</p>
                <p id="categorias">{
                    detalle.categorias ?
                    detalle.categorias.map( c => <Categoria categoria={c.categoria} /> )
                    : ""
                }</p>
              
            </section>
            <section id="sec2">
                 <div className="descripcion-container">
                    <h1>{detalle.descBreve}</h1>
                </div>
                <p id="precio">Precio: ${detalle.precio.toFixed(2)}</p>
                <article id="descripcion-completa">
                    {detalle.descCompleta}
                </article>
            </section>
        </main>
     );
}
 
export default Detalle;