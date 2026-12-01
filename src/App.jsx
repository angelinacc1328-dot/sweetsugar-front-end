import { Routes, Route, Navigate } from "react-router-dom";
import ClientesLista from "./components/ClientesLista";
import ClientesForm from './components/ClientesForm'
import EmpleadosLista from "./components/EmpleadosLista";
import EmpleadosForm from './components/EmpleadosForm'
import ProductosLista from "./components/ProductosLista";
import ProductosForm from './components/ProductosForm'
import Materias_primasLista from "./components/Materias_primasLista";
import Materias_primasForm from './components/Materias_primasForm'
import Lotes_produccionLista from "./components/Lotes_produccionLista";
import Lotes_produccionForm from './components/Lotes_produccionForm'
import ProvedoresLista from"./components/ProvedoresLista";
import ProvedoresForm from './components/ProvedoresForm'



import MenuNavegacion from "./components/MenuNavegacion";
import './App.css'
function App() {

    return (
        <div>
            <header>
            <h1>Sweet Sugar</h1>
            <p>Sistema de gestión de clientes</p>
            </header>
       < MenuNavegacion/>
        <Routes>
            <Route path="/" element={<Navigate to= "/clientes"/>}/>
            <Route path="/clientes" element={<ClientesLista />} />
            <Route path="/clientes/formulario" element={<ClientesForm />} />

            <Route path="/empleados" element={<EmpleadosLista />} />
            <Route path="/empleados/formulario" element={<EmpleadosForm />} />

            <Route path="/productos" element={<ProductosLista />} />
            <Route path="/productos/formulario" element={<ProductosForm />} />

            <Route path="/materias_primas" element={<Materias_primasLista />} />
            <Route path="/materias_primas/formulario" element={<Materias_primasForm />} />


            <Route path="/lotes_produccion" element={<Lotes_produccionLista />} />
            <Route path="/lotes_produccion/formulario" element={<Lotes_produccionForm />} />


            <Route path="/provedores" element={<ProvedoresLista />} />
            <Route path="/provedores/formulario" element={<ProvedoresForm />} />


        </Routes>
        </div>
    )

}

export default App;
