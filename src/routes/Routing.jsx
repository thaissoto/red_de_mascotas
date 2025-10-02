import { BrowserRouter as Router,Route,Routes } from "react-router-dom";
import Inicio from "../pages/Inicio";
import Registro from "../pages/Registro";
import Principal from "../pages/Principal";
import SubirMascota from "../pages/SubirMascota";
import Reportes from "../Components/Repotes";
import OlvidoContraseña from "../Components/OlvidoContraseña";
import Mascotasencontradas from "../pages/Mascotasencontradas";
import Admin from "../pages/Admin";
function Routing() {
    return(
        <Router>
            <Routes>
                <Route path="/" element={<Inicio/>}/>
                <Route path="/registro" element={<Registro/>}/>
                <Route path="/principal" element={<Principal/>}/>
                <Route path="/mascotas" element={<SubirMascota/>}/>
                <Route path="/reportes" element={<Reportes/>}/>
                <Route path="/olvido" element={<OlvidoContraseña/>}/>
                <Route path="/encontradas" element={<Mascotasencontradas/>}/>
                <Route path="/admin" element={<Admin/>}/>
            </Routes>
        </Router>
    )   
}
export default Routing