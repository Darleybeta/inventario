import { BrowserRouter,Route,Routes } from "react-router-dom";
import Inicio from "./paginas/inicio";
const App =()=>(
    <BrowserRouter>
        <Routes>
            <Route exact path="/" element={<Inicio/>}/>
        </Routes>
    </BrowserRouter>
)
export default App
