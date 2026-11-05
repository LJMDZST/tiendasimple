import Categoria from '../categoria/Categoria';
import './CardProducto.css';

const CardProducto = ({
    id = 0,
    descBreve = "Titulo del Producto",
    categoria ="Categoria del Producto",
    precioU = 0,
    imagen = "#"
}) => {
    return ( 
        <div className="card">
            <img 
                src={imagen} 
                alt="Portada del producto" 
                width="150"    
            />
            <p class="titulo-producto">{descBreve}</p>
            <Categoria categoria={categoria} />
            <p class="precio">Precio: ${precioU}</p>
        </div>
     );
}
 
export default CardProducto;