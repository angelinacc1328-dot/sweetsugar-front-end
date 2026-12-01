import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { ClientesProvider } from './context/ClientesContext.jsx'
import { EmpleadosProvider } from './context/EmpleadosContext.jsx'
import {ProductosProvider} from './context/ProductosContext.jsx'
import {Materias_primasProvider} from './context/Materias_primasContext.jsx'
import { Lotes_produccionProvider } from './context/Lotes_produccionContext.jsx'
import {ProvedoresProvider} from './context/ProvedoresContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <ClientesProvider>
      <EmpleadosProvider>
        <ProductosProvider>
          <Materias_primasProvider>
            <Lotes_produccionProvider>
              <ProvedoresProvider>
                <App />
              </ProvedoresProvider>
            </Lotes_produccionProvider>
          </Materias_primasProvider>
        </ProductosProvider>
      </EmpleadosProvider>
    </ClientesProvider>
    </BrowserRouter>
  </StrictMode>,
)
//browserrouter es el componente que habilita las rutas  de navegacion entre nuestra app
//los componentes que esten dentro de la app podran acceder a datos y funciones q se comparten en clientescontext
//proporcionan los contextos