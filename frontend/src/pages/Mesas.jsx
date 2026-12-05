/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import "bootstrap/dist/css/bootstrap.min.css"
import { motion } from "framer-motion"

export default function Mesas() {

  // Navegación
  const navigate = useNavigate()

  // Estado visual de la pantalla
  const [zona, setZona] = useState("salon")
  const [mesas, setMesas] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
  document.title = "Restaurante San José Web – Gestión de Mesas";
}, []);

  // ============================
  // Control de acceso (solo jefe / camarero)
  // ============================
  useEffect(() => {
    const saved = localStorage.getItem("usuario")
    const user = saved ? JSON.parse(saved) : null

    if (!user) {
      navigate("/login")
      return
    }

    const rol = (user.rol || "").toLowerCase()
    if (rol === "cliente") navigate("/")
  }, [navigate])


  // ============================
  // Cargar mesas desde el backend
  // ============================
  useEffect(() => {
    const fetchMesas = async () => {
      try {
        const res = await axios.get("http://localhost:8081/api/mesas")
        setMesas(res.data)
      } catch (err) {
        console.error("Error cargando mesas:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchMesas()
  }, [])


  // ============================
  // Utilidades de estado visual
  // ============================
  const getEstadoVisual = (estadoBack) => {
    if (!estadoBack || estadoBack === "libre") return "libre"
    if (estadoBack === "pendiente" || estadoBack === "preparando") return "ocupada"
    if (estadoBack === "listo") return "pagando"
    return estadoBack
  }

  const getColor = (estado) =>
    estado === "libre"
      ? "#198754"
      : estado === "ocupada"
      ? "#ffc107"
      : "#dc3545"


  // Filtrar solo las mesas de la zona seleccionada
  const mesasZona = mesas
    .filter((m) => m.zona === zona)
    .sort((a, b) => a.numero - b.numero)


  // ============================
  // Generar cuadrícula visual según zona
  // ============================
  let columnas = zona === "salon" ? 3 : 7
  let filas = []

  if (zona === "salon") {
    const porColumna = Math.ceil(mesasZona.length / columnas)
    for (let i = 0; i < columnas; i++) {
      const col = mesasZona.slice(i * porColumna, i * porColumna + porColumna).reverse()
      if (col.length > 0) filas.push(col)
    }
  } else if (zona === "terraza") {
    for (let i = 0; i < mesasZona.length; i += columnas) {
      const fila = mesasZona.slice(i, i + columnas).reverse()
      filas.push(fila)
    }
    filas = filas.reverse()
  }


  // Imagen de fondo según zona
  const bgImage =
    zona === "salon"
      ? "url('/img/salon.jpg')"
      : zona === "terraza"
      ? "url('/img/terraza.jpg')"
      : "url('/img/barra.jpg')"


  // ============================
  // Render
  // ============================
  return (
    <main
      className="d-flex flex-column align-items-center justify-content-center text-light"
      style={{
        minHeight: "100vh",
        background: `
          linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.9)),
          ${bgImage} center center / cover no-repeat
        `,
        backgroundAttachment: "fixed",
        fontFamily: "'Poppins', sans-serif",
        paddingTop: "100px",
        paddingBottom: "60px",
      }}
    >
      <motion.div
        className="container rounded-4 shadow-lg text-center py-5 px-4"
        style={{
          backgroundColor: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.2)",
          maxWidth: zona === "salon" ? "850px" : "1000px",
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >

        {/* ============================
            TÍTULO
        ============================ */}
        <motion.h1
          className="fw-bold mb-4"
          style={{
            fontFamily: "'Playfair Display', serif",
            letterSpacing: "1px",
            textShadow: "2px 2px 8px rgba(0,0,0,0.6)",
          }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Gestión de Mesas
        </motion.h1>


        {/* ============================
            BOTONES DE ZONA
        ============================ */}
        <div className="mb-5">
          {["salon", "terraza", "barra"].map((z) => (
            <motion.button
              key={z}
              onClick={() => setZona(z)}
              className={`btn me-3 ${zona === z ? "btn-light" : "btn-outline-light"}`}
              style={{
                borderRadius: "30px",
                padding: "8px 24px",
                fontWeight: "500",
                textTransform: "capitalize",
              }}
              whileHover={{ scale: 1.05 }}
            >
              {z}
            </motion.button>
          ))}
        </div>


        {/* ============================
            ESTADO: CARGANDO
        ============================ */}
        {loading ? (
          <div className="d-flex flex-wrap justify-content-center gap-4">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="placeholder-glow d-flex flex-column justify-content-center align-items-center"
                style={{
                  width: "110px",
                  height: "110px",
                  borderRadius: "15px",
                  backgroundColor: "rgba(255,255,255,0.1)",
                }}
              >
                <span className="placeholder col-8 mb-2"></span>
                <span className="placeholder col-6"></span>
              </div>
            ))}
          </div>
        ) : zona === "barra" ? (


          // ============================
          // ZONA BARRA
          // ============================
          <motion.div
            className="d-flex flex-wrap justify-content-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {mesasZona.map((mesa) => {
              const estado = getEstadoVisual(mesa.estado)
              const color = getColor(estado)

              return (
                <motion.div
                  key={mesa.id}
                  onClick={() =>
                    navigate(`/mesa/barra/${mesa.id}`, {
                      state: { numero: mesa.numero },
                    })
                  }
                  className="d-flex flex-column justify-content-center align-items-center shadow-sm"
                  style={{
                    width: "110px",
                    height: "110px",
                    borderRadius: "15px",
                    backgroundColor: color,
                    boxShadow: "0 6px 12px rgba(0,0,0,0.4)",
                    cursor: "pointer",
                  }}
                  whileHover={{ scale: 1.08 }}
                >
                  <h5 className="fw-bold text-white mb-1">Barra {mesa.numero}</h5>
                  <small className="text-white-50 text-capitalize">{estado}</small>
                </motion.div>
              )
            })}
          </motion.div>

        ) : (


          // ============================
          // SALÓN / TERRAZA
          // ============================
          <div
            className={`d-flex ${
              zona === "salon"
                ? "justify-content-center gap-5"
                : "flex-column align-items-center gap-4"
            }`}
            style={{ margin: "0 auto" }}
          >
            {filas.map((fila, idx) => (
              <div
                key={idx}
                className={`d-flex ${
                  zona === "salon"
                    ? "flex-column justify-content-center gap-4"
                    : "justify-content-center gap-4"
                }`}
              >
                {fila.map((mesa) => {
                  const estado = getEstadoVisual(mesa.estado)
                  const color = getColor(estado)

                  return (
                    <motion.div
                      key={mesa.id}
                      onClick={() =>
                        navigate(`/mesa/${zona}/${mesa.id}`, {
                          state: { numero: mesa.numero },
                        })
                      }
                      className="d-flex flex-column justify-content-center align-items-center shadow-sm"
                      style={{
                        width: zona === "salon" ? "110px" : "100px",
                        height: zona === "salon" ? "110px" : "100px",
                        borderRadius: "15px",
                        backgroundColor: color,
                        boxShadow: "0 6px 12px rgba(0,0,0,0.4)",
                        cursor: "pointer",
                      }}
                      whileHover={{ scale: 1.08 }}
                    >
                      <h5 className="fw-bold text-white mb-1">Mesa {mesa.numero}</h5>
                      <small className="text-white-50 text-capitalize">{estado}</small>
                    </motion.div>
                  )
                })}
              </div>
            ))}
          </div>
        )}


        {/* ============================
            LEYENDA
        ============================ */}
        {!loading && (
          <motion.div
            className="mt-5 d-flex justify-content-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <span>
              <span
                className="rounded-circle me-2 d-inline-block"
                style={{ width: 15, height: 15, backgroundColor: "#198754" }}
              ></span>
              Libre
            </span>

            <span>
              <span
                className="rounded-circle me-2 d-inline-block"
                style={{ width: 15, height: 15, backgroundColor: "#ffc107" }}
              ></span>
              Ocupada
            </span>
          </motion.div>
        )}

      </motion.div>
    </main>
  )
}
