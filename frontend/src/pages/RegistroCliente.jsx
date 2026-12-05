/* src/pages/RegistroCliente.jsx */
import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import axios from "axios"

export default function RegistroCliente() {
  const [nombre, setNombre] = useState("")
  const [usuario, setUsuario] = useState("")
  const [contrasena, setContrasena] = useState("")
  const [repite, setRepite] = useState("")
  const [error, setError] = useState("")
  const [okMsg, setOkMsg] = useState("")
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setOkMsg("")

    

    if (contrasena !== repite) {
      setError("Las contraseñas no coinciden")
      return
    }

    try {
      await axios.post("http://localhost:8081/api/auth/registro-cliente", {
        nombre,
        usuario,
        contrasena,
      })

      setOkMsg("Cuenta creada correctamente. Redirigiendo al login...")
      setTimeout(() => navigate("/login"), 1500)
    } catch (err) {
      console.error(err)
      const msg = err.response?.data?.mensaje || "Error al registrar el cliente"
      setError(msg)
    }
  }

  return (
    <div className="login-hero">
      <div className="login-overlay" />

      <div className="login-content">
        <div className="login-card">
          <div className="login-logo-wrapper">
            <img
              src="/img/LOGO SAN JOSE.svg"
              alt="Logo Restaurante San José"
              className="login-logo"
            />
          </div>

          <h2 className="login-title">Registro de cliente</h2>
          <p className="login-subtitle">Crea tu cuenta para hacer pedidos</p>

          {error && <div className="login-error">{error}</div>}
          {okMsg && <div className="login-ok">{okMsg}</div>}

          <form onSubmit={handleSubmit}>
            <div className="login-field">
              <label>Nombre</label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Tu nombre"
                required
              />
            </div>

            <div className="login-field">
              <label>Usuario</label>
              <input
                type="text"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                placeholder="Ej: alexcliente"
                required
              />
            </div>

            <div className="login-field">
              <label>Contraseña</label>
              <input
                type="password"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                placeholder="••••••"
                required
              />
            </div>

            <div className="login-field">
              <label>Repite la contraseña</label>
              <input
                type="password"
                value={repite}
                onChange={(e) => setRepite(e.target.value)}
                placeholder="••••••"
                required
              />
            </div>

            <button type="submit" className="login-button">
              Crear cuenta
            </button>
          </form>

          <p className="login-footer">
            ¿Ya tienes cuenta?{" "}
            <Link
              to="/login"
              className="text-decoration-underline"
              style={{ color: "#f8d7a4" }}
            >
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>

      

      <style>{`
        .login-hero {
          position: relative;
          min-height: 100vh;
          padding-top: 96px;
          padding-bottom: 40px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: center;
          background-image:
            linear-gradient(rgba(0,0,0,0.78), rgba(0,0,0,0.78)),
            url('/img/restaurante.jpg');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          color: #fff;
        }

        .login-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at top, rgba(255,255,255,0.12), transparent);
          pointer-events: none;
        }

        .login-content {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 380px;         
          padding: 0 1rem;
          display: flex;
          justify-content: center;
        }

        .login-card {
          width: 100%;
          background: rgba(0,0,0,0.78);
          border-radius: 18px;
          padding: 1.8rem 1.9rem 1.6rem;  
          box-shadow: 0 18px 45px rgba(0,0,0,0.85);
          backdrop-filter: blur(7px);
        }

        .login-logo-wrapper {
          display: flex;
          justify-content: center;
          margin-bottom: 1rem;
        }

        .login-logo {
          height: 150px;            
          width: auto;
          filter: drop-shadow(0 4px 12px rgba(0,0,0,0.8));
        }

        .login-title {
          text-align: center;
          font-size: 1.15rem;       
          letter-spacing: 0.15em;
          text-transform: uppercase;
          margin-bottom: 0.3rem;
        }

        .login-subtitle {
          text-align: center;
          font-size: 0.85rem;
          color: #dddddd;
          margin-bottom: 1.3rem;
        }

        .login-error {
          background: rgba(220, 53, 69, 0.92);
          color: #fff;
          border-radius: 10px;
          padding: 0.5rem 0.8rem;
          font-size: 0.8rem;
          margin-bottom: 0.9rem;
        }

        .login-ok {
          background: rgba(25, 135, 84, 0.9);
          color: #fff;
          border-radius: 10px;
          padding: 0.5rem 0.8rem;
          font-size: 0.8rem;
          margin-bottom: 0.9rem;
        }

        .login-field {
          margin-bottom: 0.95rem;
        }

        .login-field label {
          display: block;
          font-size: 0.8rem;
          margin-bottom: 0.25rem;
          text-transform: uppercase;
          letter-spacing: 0.09em;
          color: #f0f0f0;
        }

        .login-field input {
          width: 100%;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.2);
          padding: 0.6rem 0.9rem;
          background: rgba(0,0,0,0.55);
          color: #fff;
          outline: none;
          font-size: 0.9rem;
        }

        .login-field input::placeholder {
          color: #bcbcbc;
        }

        .login-field input:focus {
          border-color: #ffffff;
          box-shadow: 0 0 0 1px rgba(255,255,255,0.4);
        }

        .login-button {
          width: 100%;
          border: none;
          border-radius: 999px;
          padding: 0.65rem 1rem;
          margin-top: 0.3rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-size: 0.85rem;
          cursor: pointer;
          background: #ffffff;
          color: #111;
          transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
        }

        .login-button:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 22px rgba(0,0,0,0.55);
          background: #f0f0f0;
        }

        .login-footer {
          margin-top: 1.2rem;
          font-size: 0.78rem;
          text-align: center;
          color: #cccccc;
          line-height: 1.5;
        }

        @media (max-width: 576px) {
          .login-card {
            padding: 1.6rem 1.4rem 1.4rem;
          }
          .login-logo {
            height: 135px;
          }
        }
      `}</style>
    </div>
  )
}
