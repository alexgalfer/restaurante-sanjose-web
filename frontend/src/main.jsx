console.log("React frontend cargado")

import { createRoot } from "react-dom/client"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useState, useEffect } from "react"

import Header from "./components/header.jsx"

import Inicio from "./pages/Inicio.jsx"
import Mesas from "./pages/Mesas.jsx"
import Carta from "./pages/Carta.jsx"
import Takeaway from "./pages/Takeaway.jsx"
import Ubicacion from "./pages/Ubicacion.jsx"
import MesaDetalle from "./pages/MesaDetalle.jsx"
import Login from "./pages/Login.jsx"
import RegistroCliente from "./pages/RegistroCliente.jsx"


import "./index.css"


export default function App() {
  const [usuario, setUsuario] = useState(null)

  // Cargar usuario guardado al arrancar la app
  useEffect(() => {
    const saved = localStorage.getItem("usuario")
    if (saved) {
      try {
        setUsuario(JSON.parse(saved))
      } catch {
        setUsuario(null)
      }
    }
  }, [])

  return (
    <BrowserRouter>
      {/* Pasamos usuario y setUsuario al Header */}
      <Header usuario={usuario} setUsuario={setUsuario} />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/mesas" element={<Mesas />} />
        <Route path="/carta" element={<Carta />} />
        <Route path="/takeaway" element={<Takeaway />} />
        <Route path="/ubicacion" element={<Ubicacion />} />
        <Route path="/mesa/:zona/:id" element={<MesaDetalle />} />
        <Route path="/login" element={<Login setUsuario={setUsuario} />} />
        <Route path="/registro" element={<RegistroCliente />} />

      </Routes>
    </BrowserRouter>
  )
}

// ⬇️ y aquí seguimos usando App como antes
createRoot(document.getElementById("root")).render(<App />)
