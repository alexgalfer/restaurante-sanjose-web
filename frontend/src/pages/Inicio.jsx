/* eslint-disable no-unused-vars */
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css'
import { motion } from 'framer-motion'

export default function Inicio() {

  // Estado para raciones destacadas
  const [destacadas, setDestacadas] = useState([])
  const [loadingDestacadas, setLoadingDestacadas] = useState(true)

   useEffect(() => {
  document.title = "Restaurante San José Web";
  }, []);
  // Cargar raciones destacadas al iniciar la vista
  useEffect(() => {
    const fetchDestacadas = async () => {
      try {
        const response = await axios.get('http://localhost:8081/api/productos')

        const idsDestacados = [1, 16, 5, 12]
        const seleccionadas = response.data.filter(p =>
          idsDestacados.includes(p.id)
        )

        setDestacadas(seleccionadas)
      } catch (error) {
        console.error('Error al cargar raciones destacadas:', error)
      } finally {
        setLoadingDestacadas(false)
      }
    }

    fetchDestacadas()
  }, [])

  return (
    <main
      className="text-center text-light"
      style={{
        overflowX: 'hidden',
        fontFamily: "'Poppins', sans-serif",
      }}
    >

      {/* HERO PRINCIPAL */}
      <section
        className="d-flex flex-column justify-content-center align-items-center text-center"
        style={{
          minHeight: '100vh',
          background: `
            linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.65)),
            url('/img/restaurante.jpg') center center / cover no-repeat
          `,
          backgroundAttachment: 'fixed',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1 }}
          className="d-flex flex-column align-items-center justify-content-center"
          style={{ marginTop: '-100px' }}
        >

          {/* Logo principal */}
          <motion.img
            src="/img/LOGO SAN JOSE.svg"
            alt="Logo Restaurante San José"
            initial={{ opacity: 0, y: -30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1 }}
            style={{
              width: 340,
              marginBottom: -100,
              filter: 'drop-shadow(0 8px 15px rgba(0,0,0,0.6))',
            }}
          />

          {/* Título y lema */}
          <h1
            className="display-4 fw-bold mb-2"
            style={{
              fontFamily: "'Playfair Display', serif",
              letterSpacing: '1px',
              textShadow: '2px 2px 6px rgba(0,0,0,0.6)',
            }}
          >
            Restaurante San José
          </h1>

          <p
            className="lead mb-4"
            style={{
              color: '#f8f9fa',
              textShadow: '1px 1px 4px rgba(0,0,0,0.6)',
              fontSize: '1.15rem',
            }}
          >
            Desde 1999
          </p>

          {/* Botón para ir a la carta */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <Link
              to="/carta"
              className="btn btn-light fw-semibold px-4 py-2 rounded-pill shadow-sm"
              style={{
                fontSize: '1.05rem',
                letterSpacing: '0.5px',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = 'scale(1.05)')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = 'scale(1)')
              }
            >
              Ver Nuestra Carta
            </Link>
          </motion.div>

        </motion.div>
      </section>

      {/* SOBRE NOSOTROS */}
      <section className="py-5 bg-light text-dark">
        <div className="container">
          <h2
            className="fw-bold mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '2.2rem',
              letterSpacing: '1px',
            }}
          >
            Sobre Nosotros
          </h2>

          <p
            className="mx-auto"
            style={{
              maxWidth: 850,
              fontSize: '1.1rem',
              lineHeight: 1.7,
            }}
          >
            Desde 1999, Restaurante San José ha sido un punto de encuentro para
            nuestros vecinos y visitantes.
            <br /><br />
            Ven a descubrirlo y prueba nuestra comida al mejor servicio.
          </p>
        </div>
      </section>

      {/* RACIONES DESTACADAS (dinámicas) */}
      <section className="py-5 text-dark bg-white">
        <div className="container">
          <h2
            className="fw-bold mb-5"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem' }}
          >
            Raciones Destacadas
          </h2>

          {/* Estado de carga */}
          {loadingDestacadas ? (
            <p className="text-secondary">Cargando...</p>
          ) : destacadas.length === 0 ? (
            <p className="text-secondary">No hay raciones destacadas configuradas.</p>
          ) : (
            <div className="row g-4 justify-content-center">
              {destacadas.map((item, i) => (
                <motion.div
                  key={item.id ?? i}
                  className="col-md-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.2 }}
                >
                  <div className="card border-0 shadow-sm h-100 rounded-4 overflow-hidden">
                    <div className="card-body">
                      <h5 className="card-title fw-semibold">{item.nombre}</h5>
                      <p className="card-text text-muted mb-2">{item.descripcion}</p>
                      <p className="card-text text-secondary fw-semibold">
                        {Number(item.precio).toFixed(2)} €
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* OPINIONES */}
      <section
        className="py-5 text-light"
        style={{ background: 'linear-gradient(135deg, #6b0f1a 0%, #b91372 100%)' }}
      >
        <div className="container">
          <h2
            className="fw-bold mb-5"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem' }}
          >
            Opiniones de Nuestros Clientes
          </h2>

          <div className="row g-4 justify-content-center">
            {[
              {
                text: '“Local muy amplio y con unos desayunos impresionantes. Raciones abundantes y muy ricas. Personal muy amable.”',
                author: '— María G.',
              },
              {
                text: '“Paramos por casualidad y nos sorprendió para bien. Bocadillos buenísimos y raciones generosas.”',
                author: '— Javier R.',
              },
              {
                text: '“Muy buena comida y servicio rápido. Ideal para comer en familia o con amigos.”',
                author: '— Laura S.',
              }
            ].map((op, i) => (
              <motion.div
                key={i}
                className="col-md-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
              >
                <div className="p-4 bg-dark rounded-4 shadow-sm h-100">
                  <p className="fst-italic">{op.text}</p>
                  <p className="fw-semibold mb-0 text-warning">{op.author}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="bg-dark text-light py-4 border-top"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        <div className="container">
          <h5 className="fw-semibold mb-2">Horario</h5>
          <p className="mb-3">L–D · 07:00–01:00</p>

          <hr
            style={{
              borderColor: 'rgba(255,255,255,0.1)',
              width: '80%',
              margin: '15px auto',
            }}
          />

          <p className="text-secondary mb-0" style={{ fontSize: '0.9rem' }}>
            © {new Date().getFullYear()} Restaurante San José. Todos los derechos reservados.
            <br />
            <span style={{ fontSize: '0.85rem', color: '#aaa' }}>
              Made by <strong>Alejandro Galván Fernández</strong>
            </span>
          </p>
        </div>
      </footer>
    </main>
  )
}
