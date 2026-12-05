/* src/pages/Login.jsx */
import { useState, useEffect } from "react"
import { useNavigate, Link } from "react-router-dom"
import axios from "axios"

export default function Login({ setUsuario }) {
  const [usuario, setUsuarioInput] = useState("")
  const [contrasena, setContrasena] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()


  useEffect(() => {
  document.title = "Restaurante San José Web - Login";
  }, []);
  // Si ya hay usuario logueado, no tiene sentido mostrar el login
  useEffect(() => {
    const saved = localStorage.getItem("usuario")
    if (saved) {
      try {
        JSON.parse(saved)
        navigate("/")
      } catch {
        // si está corrupto, no hacemos nada y dejamos el login
      }
    }
  }, [navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    try {
      const res = await axios.post("http://localhost:8081/api/auth/login", {
        usuario,
        contrasena,
      })

      const user = res.data // { id, usuario, rol }

      if (setUsuario) {
        setUsuario(user)
      }
      localStorage.setItem("usuario", JSON.stringify(user))

      navigate("/")
    } catch (err) {
      console.error(err)
      setError("Usuario o contraseña incorrectos")
    }
  }

  return (
    <div className="login-hero">
      <div className="login-overlay" />

      <div className="login-content">
        <div className="login-card">
          {/* LOGO DEL BAR ENCIMA DEL FORMULARIO */}
          <div className="login-logo-wrapper">
            <img
              src="/img/LOGO SAN JOSE.svg"
              alt="Logo Restaurante San José"
              className="login-logo"
            />
          </div>

          <h2 className="login-title">Acceso Restaurante San José</h2>
          <p className="login-subtitle">Introduce tus credenciales</p>

          {error && <div className="login-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="login-field">
              <label>Usuario</label>
              <input
                type="text"
                value={usuario}
                onChange={(e) => setUsuarioInput(e.target.value)}
                placeholder="Ej: alex"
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

            <button type="submit" className="login-button">
              Entrar
            </button>
          </form>

          {/* Footer con enlace a registro */}
          <p className="login-footer">
            Acceso para jefe, camareros y clientes registrados
            <br />
            ¿Eres cliente nuevo?{" "}
            <Link
              to="/registro"
              className="text-decoration-underline"
              style={{ color: "#f8d7a4" }}
            >
              Crear cuenta
            </Link>
          </p>
        </div>
      </div>

      <style>{`
        .login-hero {
          position: relative;
          min-height: 100vh;           /* ⬅️ ocupa toda la pantalla */
          padding-top: 96px;           /* ⬅️ espacio para el header fijo */
          padding-bottom: 40px;        /* ⬅️ respirito abajo, sin banda blanca */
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
          max-width: 430px;
          padding: 0 1rem;
          display: flex;
          justify-content: center;
        }

        .login-card {
          width: 100%;
          background: rgba(0,0,0,0.78);
          border-radius: 20px;
          padding: 2.2rem 2.4rem 2rem;
          box-shadow: 0 22px 55px rgba(0,0,0,0.85);
          backdrop-filter: blur(7px);
        }

        .login-logo-wrapper {
          display: flex;
          justify-content: center;
          margin-bottom: 1.3rem;
        }

        .login-logo {
          height: 190px;
          width: auto;
          filter: drop-shadow(0 4px 12px rgba(0,0,0,0.8));
        }

        .login-title {
          text-align: center;
          font-size: 1.3rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          margin-bottom: 0.4rem;
        }

        .login-subtitle {
          text-align: center;
          font-size: 0.9rem;
          color: #dddddd;
          margin-bottom: 1.6rem;
        }

        .login-error {
          background: rgba(220, 53, 69, 0.92);
          color: #fff;
          border-radius: 10px;
          padding: 0.55rem 0.85rem;
          font-size: 0.85rem;
          margin-bottom: 1rem;
        }

        .login-field {
          margin-bottom: 1.1rem;
        }

        .login-field label {
          display: block;
          font-size: 0.8rem;
          margin-bottom: 0.3rem;
          text-transform: uppercase;
          letter-spacing: 0.09em;
          color: #f0f0f0;
        }

        .login-field input {
          width: 100%;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.2);
          padding: 0.65rem 0.9rem;
          background: rgba(0,0,0,0.55);
          color: #fff;
          outline: none;
          font-size: 0.95rem;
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
          padding: 0.75rem 1rem;
          margin-top: 0.4rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-size: 0.9rem;
          cursor: pointer;
          background: #ffffff;
          color: #111;
          transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
        }

        .login-button:hover {
          transform: translateY(-1px);
          box-shadow: 0 10px 26px rgba(0,0,0,0.55);
          background: #f0f0f0;
        }

        .login-footer {
          margin-top: 1.5rem;
          font-size: 0.8rem;
          text-align: center;
          color: #cccccc;
          line-height: 1.5;
        }

        @media (max-width: 576px) {
          .login-card {
            padding: 1.9rem 1.5rem 1.6rem;
          }
          .login-logo {
            height: 165px;
          }
        }
      `}</style>
    </div>
  )
}
