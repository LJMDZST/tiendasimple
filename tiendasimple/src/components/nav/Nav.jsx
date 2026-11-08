import { Link } from 'react-router';
import './Nav.css'

const Nav = () => {
    return ( 
    <nav>
        <ul>
            <li><Link className="titulo" to="/">TiendaSimple</Link></li>
            <li><Link to="/catalogo">Catalogo</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
        </ul>
    </nav> );
}
 
export default Nav;