import {Navegacion} from './components/navegacion/Navegacion.js';
import {Router} from './router/Router.tsx';

import './styles/App.css';

const App = () => {

  const miNombreYApellido = "LJMDZST"
  const miDNI = "12345678"
  return (
    <div className="root">
      <header>
        <img width="80" src="https://upload.wikimedia.org/wikipedia/commons/6/6c/Unl_argentina_logo.png?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=thumbnail_unscaled" alt="Logo UNL" />
        <Navegacion />
      </header>
      <main>
        
        <h1>TiendaSimple</h1>
        <Router />
      </main>
      <footer>
        <p>Desarrollado por: <span>{miNombreYApellido}</span> DNI : <span>{miDNI}</span></p>
      </footer>
    </div>
  )
}

export default App;
