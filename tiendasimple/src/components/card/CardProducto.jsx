import {useNavigate} from 'react-router';
import Categoria from '../categoria/Categoria';
import './CardProducto.css';

const CardProducto = ({
    id = 0,
    descBreve = "Titulo del Producto",
    categorias = [],
    precio = 0,
    urlImagen = "#"
}) => {

    let navigate = useNavigate();
    


    return ( 
        <div className="card" 
            onClick={()=>navigate(`/detalle/${id}`)}
        >
            <div className="img-container"> <img 
                src={urlImagen} 
                alt="Portada del producto" 
                width="150"    
            /></div>
            <p className="titulo-producto">{descBreve.slice(0,20)}..</p>
            <div className="categoria-container">{categorias.map(({categoria}) => <Categoria key={`cat-${id}-${categoria.id}`} categoria={categoria.nom} />)}</div>
            <p className="precio">Precio: ${precio}</p>
        </div>
        
     );
}
 
export default CardProducto;