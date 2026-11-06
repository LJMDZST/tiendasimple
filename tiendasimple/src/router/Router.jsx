
import Catalogo from "../pages/catalogo/Catalogo";
import Detalle from "../pages/detalle/Detalle";
import Error404 from "../pages/error/Error404";

import { BrowserRouter, Routes, Route } from "react-router";

const Router = () => {
    return ( 
        <BrowserRouter>
            <Routes>
                {/* Vista de catalogo (Página inicial) */}
                <Route path="/" element={<Catalogo />} />
                    {/* Vista de catalogo */}
                <Route path="/catalogo" element={<Catalogo />} />
                {/* Vista de producto */}
                <Route path="/detalle" element={<Detalle />} />
                {/* Página no encontrada */}
                <Route path="*" element={<Error404 />} />
            </Routes>
        </BrowserRouter>
    );
}
 
export default Router;