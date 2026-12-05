/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import jsPDF from 'jspdf'
import { motion } from 'framer-motion'
import 'bootstrap/dist/css/bootstrap.min.css'

export default function Takeaway() {
  const navigate = useNavigate()
  const location = useLocation()

  // Lista de pedidos guardados en localStorage
  const [pedidos, setPedidos] = useState(() => {
    try {
      const guardados = localStorage.getItem('takeawayPedidos')
      return guardados ? JSON.parse(guardados) : []
    } catch (e) {
      console.error('Error leyendo takeawayPedidos:', e)
      return []
    }
  })

  const [filtro, setFiltro] = useState('todos')

  // Verificación de rol (evita acceso de cliente)
  useEffect(() => {
    const saved = localStorage.getItem("usuario")
    const user = saved ? JSON.parse(saved) : null
    if (!user) return navigate("/login")

    if ((user.rol || "").toLowerCase() === "cliente") {
      navigate("/")
    }
  }, [navigate])

  useEffect(() => {
  document.title = "Restaurante San José Web – Pedidos para llevar";
}, []);


  // Guardar pedidos en localStorage cuando cambien
  useEffect(() => {
    try {
      localStorage.setItem('takeawayPedidos', JSON.stringify(pedidos))
    } catch (e) {
      console.error('Error guardando pedidos:', e)
    }
  }, [pedidos])

  // Añadir nuevo pedido si viene desde MesaDetalle
  useEffect(() => {
    const nuevo = location.state?.nuevoPedido
    if (!nuevo) return

    setPedidos(prev => {
      if (prev.some(p => p.id === nuevo.id)) return prev
      return [...prev, nuevo]
    })

    navigate('.', { replace: true, state: {} })
  }, [location.state, navigate])

  // Color por estado
  const getColor = (estado) => {
    switch (estado) {
      case 'pendiente': return '#ffc107'
      case 'preparando': return '#fd7e14'
      case 'listo': return '#198754'
      default: return '#fff'
    }
  }

  // Calcular antigüedad del pedido
  const tiempoTranscurrido = (hora) => {
    const diff = Math.floor((Date.now() - new Date(hora)) / 60000)
    if (diff < 1) return 'recién creado'
    if (diff === 1) return 'hace 1 minuto'
    return `hace ${diff} minutos`
  }

  // Cambiar estado del pedido
  const cambiarEstado = (id, nuevoEstado) => {
    setPedidos(prev => {
      const nueva = prev.map(p =>
        p.id === id ? { ...p, estado: nuevoEstado } : p
      )
      localStorage.setItem('takeawayPedidos', JSON.stringify(nueva))
      return nueva
    })
  }

  // Eliminar pedido
  const eliminarPedido = (id) => {
    if (!confirm('¿Eliminar este pedido?')) return

    setPedidos(prev => {
      const nueva = prev.filter(p => p.id !== id)
      localStorage.setItem('takeawayPedidos', JSON.stringify(nueva))
      return nueva
    })
  }

  // Imprimir comanda de cocina
  const imprimirTicket = (pedido) => {
    const doc = new jsPDF({ unit: 'mm', format: [80, 200] })
    let y = 10

    doc.setFontSize(16)
    doc.setFont('helvetica', 'bold')
    doc.text('COMANDA COCINA', 40, y, { align: 'center' })
    y += 10

    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text('Restaurante San José', 40, y, { align: 'center' })
    y += 5
    doc.text('Talavera la Real (Badajoz)', 40, y, { align: 'center' })
    y += 6

    doc.text('----------------------------------------', 40, y, { align: 'center' })
    y += 8

    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text(`Pedido #${pedido.id}`, 10, y)
    y += 6

    if (pedido.origen) {
      doc.setFontSize(10)
      doc.text(`Origen: ${pedido.origen}`, 10, y)
      y += 5
    }

    if (pedido.cliente) {
      doc.text(`Cliente: ${pedido.cliente}`, 10, y)
      y += 5
    }

    const hora = new Date(pedido.hora)
    doc.text(
      `Hora: ${hora.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}`,
      10,
      y
    )
    y += 8

    doc.text('----------------------------------------', 40, y, { align: 'center' })
    y += 8

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(12)
    doc.text('PRODUCTOS:', 10, y)
    y += 6

    pedido.productos.forEach((p) => {
      doc.setFontSize(12)
      doc.text(`${p.cantidad}x ${p.nombre}`, 10, y)
      y += 6

      if (p.nota) {
        doc.setFontSize(9)
        doc.text(`Nota: ${p.nota}`, 12, y)
        y += 5
      }
    })

    doc.save(`comanda_cocina_${pedido.id}.pdf`)
  }

  const pedidosFiltrados =
    filtro === 'todos'
      ? pedidos
      : pedidos.filter(p => p.estado === filtro)

  return (
    <main
      className="d-flex flex-column align-items-center text-light"
      style={{
        minHeight: '100vh',
        background: `
          linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.75)),
          url('/img/restaurante.jpg') center center / cover no-repeat
        `,
        backgroundAttachment: 'fixed',
        fontFamily: "'Poppins', sans-serif",
        paddingTop: '100px',
        paddingBottom: '60px',
      }}
    >
      <motion.div
        className="container p-5 rounded-4 shadow-lg"
        style={{
          backgroundColor: 'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.2)',
          maxWidth: '950px',
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* ENCABEZADO */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1
            className="fw-bold m-0"
            style={{
              fontFamily: "'Playfair Display', serif",
              textShadow: '2px 2px 6px rgba(0,0,0,0.6)',
            }}
          >
            Pedidos para Llevar
          </h1>
        </div>

        {/* FILTROS */}
        <div className="d-flex justify-content-center gap-3 mb-4 flex-wrap">
          {['todos', 'pendiente', 'preparando', 'listo'].map((f) => (
            <button
              key={f}
              className={`btn ${
                filtro === f ? 'btn-light' : 'btn-outline-light'
              } rounded-pill px-3`}
              onClick={() => setFiltro(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* LISTA */}
        {pedidosFiltrados.length === 0 ? (
          <div className="text-secondary text-center py-4">
            No hay pedidos activos
          </div>
        ) : (
          <div className="d-flex flex-column gap-4">
            {pedidosFiltrados.map((p, idx) => (
              <motion.div
                key={p.id}
                className="p-4 rounded-4 shadow-sm"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  borderLeft: `8px solid ${getColor(p.estado)}`,
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                {/* CABECERA */}
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h5 className="fw-bold mb-0">Pedido — {p.cliente}</h5>
                  <span
                    className="fw-semibold text-capitalize"
                    style={{ color: getColor(p.estado) }}
                  >
                    {p.estado}
                  </span>
                </div>

                <div className="text-secondary small mb-1 fst-italic">
                  {p.origen || "Pedido externo"}
                </div>

                <div className="text-secondary small mb-3 fst-italic">
                  {tiempoTranscurrido(p.hora)}
                </div>

                {/* PRODUCTOS */}
                <ul className="list-unstyled text-start mb-3">
                  {p.productos.map((prod, i) => (
                    <li key={i} className="mb-1">
                      <div>
                        {prod.cantidad}x {prod.nombre} — {(prod.precio * prod.cantidad).toFixed(2)} €
                      </div>
                      {prod.nota && (
                              <small style={{ color: "#ffe8a6" }}>Nota: {prod.nota}</small>
                      )}
                    </li>
                  ))}
                </ul>

                {/* TOTAL */}
                <div className="text-end fw-bold mb-3">
                  Total:{" "}
                  {p.productos
                    .reduce((acc, prod) => acc + prod.precio * prod.cantidad, 0)
                    .toFixed(2)}{" "}
                  €
                </div>

                {/* ACCIONES */}
                <div className="d-flex flex-wrap gap-2 justify-content-end">
                  <button
                    className="btn btn-info btn-sm rounded-pill px-3"
                    onClick={() => imprimirTicket(p)}
                  >
                    Imprimir
                  </button>

                  {p.estado === 'pendiente' && (
                    <button
                      className="btn btn-warning btn-sm rounded-pill px-3"
                      onClick={() => cambiarEstado(p.id, 'preparando')}
                    >
                      Preparando
                    </button>
                  )}

                  {p.estado === 'preparando' && (
                    <button
                      className="btn btn-success btn-sm rounded-pill px-3"
                      onClick={() => cambiarEstado(p.id, 'listo')}
                    >
                      Listo
                    </button>
                  )}

                  <button
                    className="btn btn-danger btn-sm rounded-pill px-3"
                    onClick={() => eliminarPedido(p.id)}
                  >
                    Eliminar
                  </button>
                </div>

              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </main>
  )
}
