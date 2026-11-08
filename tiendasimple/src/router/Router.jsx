
import Catalogo from "../pages/catalogo/Catalogo";
import Contacto from "../pages/contacto/Contacto";
import Detalle from "../pages/detalle/Detalle";
import Error404 from "../pages/error/Error404";

import { Routes, Route } from "react-router";

const Router = () => {
    return ( 
        <Routes>
            {/* Vista de catalogo (Página inicial) */}
            <Route index element={<Catalogo />} />
            {/* Vista de catalogo */}
            <Route path="/catalogo" element={<Catalogo />} />
            {/* Vista de producto */}
            <Route path="/detalle/:idProd" element={<Detalle />} />
            {/* Página no encontrada */}
            <Route path="/contacto" element={<Contacto />} />
            <Route path="*" element={<Error404 />} />
        </Routes>
    );
}
 
export default Router;