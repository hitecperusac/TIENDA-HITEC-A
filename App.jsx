import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import Navbar from './componentes/Navbar';                                              // ✅ Importación del componente Navbar
import BuscadorProductos from './componentes/BuscadorProductos';                        // ✅ Importación del componente BuscadorProductos
import ProductoDetalle from './pages/ProductoDetalle';                                  // ✅ Importación del componente ProductoDetalle
import Productos from './componentes/Productos';                                        // ✅ Importación del componente Productos
import Servicios from "./componentes/Servicios";                                        // ✅ ajusta la ruta si está en otra carpeta
                            // ✅ Importación del componente WhatsappBoton
import Footer from './componentes/Footer';                                              // ✅ Importación del componente Footer
import Inicio from './pages/Inicio';                                                    // ✅ Importación del componente Inicio
import Ofertas from './componentes/Ofertas';
import Contacto from './componentes/Contacto';
import WhatsappFlotante from './componentes/WhatsappFlotante'; 
import BotonCompartir from './componentes/BotonCompartir';                         // ✅ Importación del componente WhatsappFlotante
import { i } from 'framer-motion/client';

function App() {
  return (
    <div className="App">                                                               {/* ✅ Contenedor principal de la aplicación*/}
      <Router>                                                                          {/* ✅ Configuración del enrutamiento con React Router*/}
        <Navbar />   
                                                                          {/* ✅ Componente de navegación superior */}  
        <Routes> 
          <Route path="/" element={<Inicio />} />                                       {/* ✅ Definición de las rutas de la aplicación */}
          <Route path="/producto/:id" element={<ProductoDetalle />} />                  {/* ✅ Ruta para el detalle de un producto */}
          <Route path="/productos" element={<Productos />} />                                 {/* ✅ Ruta para la lista de productos */}
          <Route path="/ofertas" element={<Ofertas/>} />                                 {/* ✅ Ruta para la página de ofertas */}                        
          <Route path="/servicios" element={<Servicios />} />                           {/* ✅ Ruta para la página de servicios */}  
          <Route path="/contacto" element={<Contacto />} />                       {/* ✅ Ruta para la página de contacto */}
          <Route path="*" element={<Navigate to="/" replace />} />                      {/* ✅ Ruta comodín para redirigir a la página de inicio si no se encuentra la ruta solicitada */}  
        </Routes>
        <Footer />    
         <WhatsappFlotante />    
         <BotonCompartir />                                                         {/* ✅ Componente de pie de página */}
      </Router>
    </div>
  );
}

export default App;
