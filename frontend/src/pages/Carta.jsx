/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react"
import axios from "axios"
import 'bootstrap/dist/css/bootstrap.min.css'
import { motion } from "framer-motion"

export default function Carta() {

  // Estado para almacenar productos y controlar el indicador de carga
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
  document.title = "Restaurante San José Web - Carta";
  }, []);
  // Cargar productos desde el backend al iniciar la vista
  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const response = await axios.get("http://localhost:8081/api/productos")
        setProductos(response.data)
      } catch (error) {
        console.error("Error al obtener productos:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchProductos()
  }, [])

  // Lista de categorías definidas para mostrar en la carta
  const categorias = [
    { id: "racion_pescado", nombre: "🐟 Raciones de Pescado" },
    { id: "racion_carne", nombre: "🥩 Raciones de Carne" },
    { id: "racion_entrante", nombre: "🧀 Entrantes" },
    { id: "racion_variado", nombre: "🥗 Variados" },
    { id: "bocadillo", nombre: "🥖 Bocadillos" },
    { id: "bebida", nombre: "🍹 Bebidas" },
    { id: "menu", nombre: "🍽️ Menús" },
  ]

  // Devuelve los productos filtrados por categoría
  const filtrarPorCategoria = (cat) =>
    productos.filter((p) => p.categoria === cat)

  return (
    <main
      className="text-dark d-flex justify-content-center align-items-center"
      style={{
        fontFamily: "'Poppins', sans-serif",
        background: `
          linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)),
          url('/img/restaurante.jpg') center center / cover no-repeat
        `,
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        paddingTop: "100px",
        paddingBottom: "80px",
      }}
    >
      <motion.div
        className="container p-5 rounded-4 shadow-lg text-center"
        style={{
          maxWidth: "950px",
          background: "linear-gradient(180deg, #fffdf8 0%, #f7f3ec 100%)",
          border: "1px solid #e0d6c2",
          boxShadow: "0 8px 25px rgba(0,0,0,0.35)",
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >

        {/* Encabezado principal */}
        <h1
          className="fw-bold mb-2"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "3rem",
            color: "#6b0f1a",
            letterSpacing: "1px",
            textShadow: "1px 1px 6px rgba(0,0,0,0.1)",
          }}
        >
          Restaurante San José
        </h1>

        <p className="text-secondary fst-italic mb-4">
          El sabor de nuestro pueblo, desde 1999
        </p>

        <hr
          style={{
            border: "none",
            borderTop: "3px solid #b91372",
            width: "70%",
            margin: "0 auto 40px auto",
            borderRadius: "5px",
          }}
        />

        {/* Secciones dinámicas por categoría */}
        {categorias.map((cat, idx) => {
          const lista = filtrarPorCategoria(cat.id)
          if (lista.length === 0) return null

          return (
            <motion.section
              key={cat.id}
              className="mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >

              {/* Título de categoría */}
              <h2
                className="fw-bold mb-3"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.9rem",
                  color: "#b91372",
                  borderBottom: "2px solid #e0d6c2",
                  display: "inline-block",
                  paddingBottom: "5px",
                }}
              >
                {cat.nombre}
              </h2>

              <div className="text-start mx-auto mt-4" style={{ maxWidth: 700 }}>

                {/* Placeholder de carga */}
                {loading
                  ? [...Array(6)].map((_, i) => (
                      <div
                        key={i}
                        className="placeholder-glow border-bottom py-2"
                        style={{ borderColor: "rgba(0,0,0,0.08)" }}
                      >
                        <span className="placeholder col-8"></span>
                        <br />
                        <span className="placeholder col-4"></span>
                      </div>
                    ))
                  : 
                  /* Listado de productos por categoría */
                  lista.map((p) => (
                    <div
                      key={p.id}
                      className="d-flex flex-column border-bottom py-2"
                      style={{
                        borderColor: "rgba(0,0,0,0.08)",
                        transition: "background-color 0.2s ease",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor =
                          "rgba(0,0,0,0.03)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "transparent")
                      }
                    >
                      <div className="d-flex justify-content-between">
                        <span className="fw-semibold">{p.nombre}</span>
                        <span>{p.precio.toFixed(2)} €</span>
                      </div>

                      {p.descripcion && (
                        <small className="text-muted fst-italic">
                          {p.descripcion}
                        </small>
                      )}
                    </div>
                  ))}

                {/* Indicaciones adicionales */}
                {cat.id === "bocadillo" && (
                  <p
                    className="mt-3 fst-italic text-secondary text-center"
                    style={{ fontWeight: "500" }}
                  >
                    Ingrediente añadido: <strong>+0,50 €</strong>
                  </p>
                )}

                {cat.id === "menu" && (
                  <p
                    className="mt-3 fst-italic text-secondary text-center"
                    style={{ fontWeight: "500" }}
                  >
                    Consultar en el restaurante
                  </p>
                )}
              </div>
            </motion.section>
          )
        })}
      </motion.div>
    </main>
  )
}
