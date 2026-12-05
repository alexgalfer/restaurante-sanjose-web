/* eslint-disable no-unused-vars */
import 'bootstrap/dist/css/bootstrap.min.css'
import { motion } from 'framer-motion'


export default function Ubicacion() {
  return (
    <main
      className="text-center text-light d-flex flex-column justify-content-center align-items-center"
      style={{
        minHeight: '100vh',
        background: `
          linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)),
          url('/img/restaurante.jpg') center center / cover no-repeat
        `,
        backgroundAttachment: 'fixed',
        fontFamily: "'Poppins', sans-serif",
        padding: '100px 20px 60px',
      }}
    >
      <motion.section
        style={{ maxWidth: 900, width: '100%' }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Título principal */}
        <motion.div
          className="mb-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1
            className="fw-bold mb-2"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '2.8rem',
              letterSpacing: '1px',
              textShadow: '2px 2px 8px rgba(0,0,0,0.5)',
            }}
          >
            📍 Nuestra Ubicación
          </h1>
          <p
            className="text-light-50"
            style={{
              color: '#eaeaea',
              fontSize: '1.15rem',
              textShadow: '1px 1px 4px rgba(0,0,0,0.4)',
              maxWidth: 700,
              margin: '0 auto',
            }}
          >
            Encuéntranos en el corazón de <strong>Talavera la Real</strong>.<br />
            
          </p>
        </motion.div>

        {/* Mapa con borde y sombra */}
        <motion.div
          style={{
            width: '100%',
            height: 450,
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 0 20px rgba(255,255,255,0.15)',
            border: '1px solid rgba(255,255,255,0.2)',
          }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <iframe
            title="Mapa Restaurante San José"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d198788.17174995103!2d-6.93454672840314!3d38.87675045841716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd16eb5f5b9de9fb%3A0x8725115bee50cb6!2sRestaurante%20San%20Jos%C3%A9!5e0!3m2!1ses!2ses!4v1761130533662!5m2!1ses!2ses"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>

        {/* Bloque inferior: dirección y contacto */}
        <motion.div
          className="mt-5 p-4 rounded-4"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(6px)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3
            className="fw-semibold mb-3"
            style={{
              fontFamily: "'Playfair Display', serif",
              letterSpacing: '0.5px',
            }}
          >
            🕒 Horario
          </h3>
          <p className="mb-3" style={{ fontSize: '1.05rem', color: '#ddd' }}>
            L–D · 07:00–01:00
          </p>

          <h4 className="fw-semibold mt-4 mb-2">📞 Contáctanos</h4>
          <p className="mb-3" style={{ fontSize: '1.1rem', color: '#f8d7a4' }}>
            Teléfono: <strong>924 44 11 38</strong>
          </p>

          <a
            href="https://www.google.com/maps/dir/?api=1&destination=Restaurante+San+José+Talavera+la+Real"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-light fw-semibold px-4 rounded-pill mt-2"
            style={{
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            📍 Cómo llegar
          </a>
        </motion.div>
      </motion.section>
    </main>
  )
}