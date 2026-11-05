
import Footer from './components/footer/Footer';

import Nav from './components/nav/Nav';
import Catalogo from './pages/catalogo/Catalogo';


import { useState } from 'react';

import './App.css';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="root">
          <header>
            <Nav />
          </header>
          <Catalogo />
          <Footer />
      </div>
    </>
  )
}

export default App;
