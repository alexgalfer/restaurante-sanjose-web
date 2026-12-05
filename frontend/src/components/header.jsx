/* eslint-disable no-unused-vars */

import { Link, NavLink, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap-icons/font/bootstrap-icons.css"

export default function Header({ usuario, setUsuario }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("usuario")
    if (setUsuario) setUsuario(null)
    navigate("/")
  }

  const rol = (usuario?.rol || "").toLowerCase()
  const esCliente = rol === "cliente"

  return (
    <motion.nav
      className="navbar navbar-expand-lg navbar-dark fixed-top"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{
        background: "rgba(0, 0, 0, 0.45)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        transition: "all 0.3s ease",
        fontFamily: "'Poppins', sans-serif",
        padding: "14px 0",   // un poco más alto
        minHeight: "72px",
      }}
    >
      <div
        className="container-fluid px-4 d-flex justify-content-between align-items-center"
        style={{ position: "relative" }} // referencia para centrar el título
      >
        {/* Enlaces lado izquierdo */}
        <ul className="navbar-nav d-none d-lg-flex flex-row gap-4 mb-0">
  {(esCliente ? ["carta"] : ["mesas", "carta"]).map((ruta) => (
    <motion.li
      key={ruta}
      className="nav-item"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
    >
      <NavLink
        to={`/${ruta}`}
        className={({ isActive }) =>
          `nav-link fw-semibold ${isActive ? "text-warning" : ""}`
        }
        style={{ transition: "color 0.3s ease" }}
      >
        {ruta.charAt(0).toUpperCase() + ruta.slice(1)}
      </NavLink>
    </motion.li>
  ))}
</ul>

        {/* LOGO / TÍTULO centrado SIEMPRE */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1,
          }}
        >
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            <Link
              to="/"
              className="navbar-brand mx-lg-4 fw-bold text-uppercase"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.9rem",
                letterSpacing: "1px",
                textShadow: "2px 2px 6px rgba(0,0,0,0.5)",
                color: "#fff",
              }}
            >
              Restaurante San José
            </Link>
          </motion.div>
        </div>

        {/* Enlaces lado derecho + ubicación + login/logout */}
        <div className="d-flex align-items-center gap-4">
          <ul className="navbar-nav d-none d-lg-flex flex-row gap-4 mb-0">
  {!esCliente && (
    <motion.li whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
      <NavLink
        to="/takeaway"
        className={({ isActive }) =>
          `nav-link fw-semibold ${isActive ? "text-warning" : ""}`
        }
        style={{ transition: "color 0.3s ease" }}
      >
        Para llevar
      </NavLink>
    </motion.li>
  )}
</ul>

          {/* Icono ubicación */}
          <motion.div
            whileHover={{ scale: 1.2 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Link
              to="/ubicacion"
              className="text-light"
              style={{
                fontSize: "1.6rem",
                textDecoration: "none",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#f8d7a4")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#ffffff")}
            >
              <i className="bi bi-geo-alt-fill"></i>
            </Link>
          </motion.div>

          {/* Si hay usuario: saludo + cerrar sesión; si no, icono login */}
          {usuario ? (
            <>
              <span
                className="text-light d-none d-lg-inline"
                style={{ fontSize: "0.9rem" }}
              >
                Hola, <strong>{usuario.usuario}</strong> ({usuario.rol})
              </span>

              <motion.div
                whileHover={{ scale: 1.2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn d-flex align-items-center gap-1 p-0 border-0 text-light"
                  style={{
                    fontSize: "1.1rem",
                    background: "transparent",
                    textDecoration: "none",
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#f8d7a4")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#ffffff")}
                >
                  <i className="bi bi-box-arrow-right"></i>
                  <span className="d-none d-md-inline" style={{ fontSize: "0.9rem" }}>
                    Cerrar sesión
                  </span>
                </button>
              </motion.div>
            </>
          ) : (
            <motion.div
              whileHover={{ scale: 1.2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link
                to="/login"
                className="text-light"
                style={{
                  fontSize: "1.6rem",
                  textDecoration: "none",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#f8d7a4")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#ffffff")}
              >
                <i className="bi bi-person-circle"></i>
              </Link>
            </motion.div>
          )}
        </div>

        {/* Menú móvil */}
        <button
          className="navbar-toggler border-0 text-light"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMobile"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
      </div>
    </motion.nav>
  )
}
