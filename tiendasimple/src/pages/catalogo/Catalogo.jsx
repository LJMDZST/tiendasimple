
import { useState } from 'react';

import './Catalogo.css';
import CardLibro from '../../components/card/CardProducto';

const mockCatalogo = [
    {
        id: 1,
        descBreve: "El Principito",
        categoria: "libro",
        precio: 10.99,
        imagen: "https://images-na.ssl-images-amazon.com/images/I/51N-u8AsmdL._SX329_BO1,204,203,200_.jpg"
    },
    {
        id: 2,
        descBreve: "Cien Años de Soledad",
        categoria: "libro",
        precio: 10.99,
        imagen: "https://images-na.ssl-images-amazon.com/images/I/51N-u8AsmdL._SX329_BO1,204,203,200_.jpg"
    },
    {
        id: 3,
        descBreve: "Harry Potter y la Piedra Filosofal",
        categoria: "libro",
        precio: 10.99,
        imagen: "https://static.wikia.nocookie.net/harrypotter/images/7/7a/Harry_Potter_and_the_Philosopher%27s_Stone_%E2%80%93_Bloomsbury_2014_Children%27s_Edition_%28Paperback_and_Hardcover%29.jpg"
    },
    {
        id:4,
        descBreve: "Harry Potter y la Piedra Filosofal",
        categoria: "libro",
        precio: 10.99,
        imagen: "https://static.wikia.nocookie.net/harrypotter/images/7/7a/Harry_Potter_and_the_Philosopher%27s_Stone_%E2%80%93_Bloomsbury_2014_Children%27s_Edition_%28Paperback_and_Hardcover%29.jpg"
    },
    {
        id: 5,
        descBreve: "Harry Potter y la Piedra Filosofal",
        categoria: "libro",
        precio: 10.99,
        imagen: "https://static.wikia.nocookie.net/harrypotter/images/7/7a/Harry_Potter_and_the_Philosopher%27s_Stone_%E2%80%93_Bloomsbury_2014_Children%27s_Edition_%28Paperback_and_Hardcover%29.jpg"
    }
];

const Catalogo = (  ) => {

    const [catalogo, setCatalogo] = useState(mockCatalogo);

    return ( 
        <main class="catalogo">
            {
                catalogo.map( libro => <CardLibro key={libro.id} {...libro} /> )
            }
        </main>
     );
}
 
export default Catalogo;