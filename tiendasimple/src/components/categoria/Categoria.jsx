import './Categoria.css';
const Categoria = ({categoria = "Categoria"}) => {
    return ( 
         <small class="categoria"> {categoria}</small>
     );
}
 
export default Categoria;