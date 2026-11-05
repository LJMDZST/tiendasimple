import './Nav.css'

const Nav = () => {
    return ( 
    <nav>
       
        <ul>
            <li><a className="titulo" href="/">TiendaSimple</a></li>
            <li><a href="/productos">Catalogo</a></li>
            <li><a href="/contacto">Contacto</a></li>
        </ul>
    </nav> );
}
 
export default Nav;