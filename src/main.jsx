import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Menu from './Paginas/Menu.jsx'
import Body from './Paginas/Body.jsx'
import Funciones from './Paginas/Funciones.jsx'
import Use from './Paginas/Use.jsx'
import Galeria from './Paginas/Galeria.jsx'
import Precios from './Paginas/Precios.jsx'
import Footer from './Paginas/Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Menu/>
    <Body/>
    <Funciones/>
    <Use/>
    <Galeria/>
    <Precios/>
    <Footer/>
  </StrictMode>,
)
