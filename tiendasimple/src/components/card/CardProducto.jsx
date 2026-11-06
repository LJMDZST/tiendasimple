import Categoria from '../categoria/Categoria';
import './CardProducto.css';

const CardProducto = ({
    id = 0,
    descBreve = "Titulo del Producto",
    categorias = [],
    precio = 0,
    urlImagen = "#"
}) => {
    return ( 
        <div className="card">
            <div className="img-container"> <img 
                src={urlImagen} 
                alt="Portada del producto" 
                width="150"    
            /></div>
            <p className="titulo-producto">{descBreve.slice(0,20)}..</p>
            <div className="categoria-container">{categorias.map( c => <Categoria categoria={c.categoria} /> )}</div>
            <p className="precio">Precio: ${precio}</p>
        </div>
     );
}
 
export default CardProducto;