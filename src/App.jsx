import { BrowserRouter, Routes, Route } from "react-router-dom"
import Principal from "./Componentes/Principal"
import Navbar from "./Componentes/NavBar"
import Header from "./Componentes/Header"
import Footer from "./Componentes/Footer"
import Moda from "./Componentes/Moda/Moda"
import DetalleProducto from "./Componentes/Producto/DetallesProducto"
function App() {


  return (
    <>
    <BrowserRouter>
      <Header />
      <Navbar />
      <Routes>
        <Route path="/" element={<Principal />} />
        <Route path="/moda" element={<Moda />} />
        <Route path="/producto/:id" element={<DetalleProducto />} />
      </Routes>
      <Footer />
    </BrowserRouter>
    
    </>
  )
}

export default App
