import './Categoria.css';
const Categoria = ({categoria = "Categoria"}) => {
    return ( 
         <small className="categoria"> {categoria}</small>
     );
}
 
export default Categoria;