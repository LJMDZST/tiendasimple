import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Categoria from "../../components/categoria/Categoria";
// import mockCatalogo from '../../../mock/mockCatalogo.json'
import './Detalle.css';
import useLocalStorage from "../../storage/useLocalStorage";

const Detalle = () => {

    const mockProd = {
        id: 1,
        descBreve: "<titulo>",
        descCompleta: "<detalle>",
        precio: 99.99,
        urlImagen: "<url>",
        categorias: [
            { categoria : { id : 1,nom:"<categoria>" } }
        ]
    };

    const {idProd} = useParams();

    const {findProd} = useLocalStorage();
    
    const [detalle,setDetalle] = useState( mockProd );    
    
    useEffect(()=>{
        setDetalle(findProd(idProd));
    },[]);



    return ( 
      <main className="detalle">
            
            <section id="sec1">
                <div className="imagen-container">
                    <img src={detalle.urlImagen} alt="Imagen de producto" />
                </div>
                <p id="id-producto">ID: 00000{detalle.id}</p>
                <p id="categorias">{
                    detalle.categorias ?
                    detalle.categorias.map( ({categoria}) => <Categoria key={`cat-${detalle.id}-${categoria.id}`} categoria={categoria.nom} /> )
                    : ""
                }</p>
              
            </section>
            <section id="sec2">
                 <div className="descripcion-container">
                    <h1>{detalle.descBreve}</h1>
                </div>
                <p id="precio">Precio: ${Number(detalle.precio).toFixed(2)}</p>
                <article id="descripcion-completa">
                    {detalle.descCompleta}
                </article>
            </section>
        </main>
        
     );
}
 
export default Detalle;