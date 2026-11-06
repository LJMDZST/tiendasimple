
import Footer from './components/footer/Footer';

import Nav from './components/nav/Nav';

import Router from './router/Router';

import './App.css';


function App() {


  return (
    <>
      <div className="root">
          <header> 
            <Nav /> 
          </header>
          
          <Router />
          
          <Footer />
      </div>
    </>
  )
}

export default App;
