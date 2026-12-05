/* eslint-disable no-unused-vars */
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'
import jsPDF from 'jspdf'
import 'bootstrap/dist/css/bootstrap.min.css'
import { motion } from 'framer-motion'

export default function MesaDetalle() {
  // Recoger parámetros de la URL
  const { zona, id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()

  // Número de la mesa recibido desde navegación (si existe)
  const [numeroMesa, setNumeroMesa] = useState(location.state?.numero || null)

  // Nombre formateado de la zona
  const nombreZona = zona.charAt(0).toUpperCase() + zona.slice(1)

  // Icono según zona
  const iconoZona =
    zona === 'terraza' ? '☀️'
      : zona === 'barra' ? '🍻'
      : '🪑'

  // Estados principales del pedido
  const [pedidoId, setPedidoId] = useState(null)
  const [detalles, setDetalles] = useState([])
  const [catalogo, setCatalogo] = useState([])
  const [loading, setLoading] = useState(true)

  // Estados de UI (modales)
  const [notaProducto, setNotaProducto] = useState(null)
  const [notaTexto, setNotaTexto] = useState('')
  const [mostrarDividir, setMostrarDividir] = useState(false)
  const [productosDividir, setProductosDividir] = useState([])
  
  // Estado para modificación de precio
  const [precioProducto, setPrecioProducto] = useState(null)
  const [precioNuevo, setPrecioNuevo] = useState('')

  // Calcular subtotal de una línea
  const getSubtotal = (d) => {
    const base = d.subtotal ?? (d.cantidad || 1) * (d.producto?.precio || 0)
    const num = Number(base)
    return Number.isNaN(num) ? 0 : num
  }

  // Evitar errores si detalles no es un array
  const detallesSeguros = Array.isArray(detalles) ? detalles : []

  // Cargar detalles del pedido desde backend
  const cargarDetallesPedido = async (idPedido) => {
    try {
      const detRes = await axios.get(
        `http://localhost:8081/api/pedido-detalle/pedido/${idPedido}`
      )

      const datos = detRes.data
      let lista = []

      if (Array.isArray(datos)) {
        lista = datos
      } else if (Array.isArray(datos?.content)) {
        lista = datos.content
      }

      setDetalles(lista)
    } catch (err) {
      console.error('Error al recargar detalles del pedido:', err.response || err)
    }
  }

  // Total de la cuenta actual
  const total = detallesSeguros.reduce(
    (acc, d) => acc + getSubtotal(d),
    0
  )

  useEffect(() => {
  document.title = `Mesa ${numeroMesa} – Restaurante San José Web`;
}, [numeroMesa]);

  // ======================================
  // CARGA INICIAL DE PEDIDO, MESA Y CATÁLOGO
  // ======================================
  useEffect(() => {
    const init = async () => {
      setLoading(true)

      try {
        let idPedidoEncontrado = null

        // Obtener número de mesa si no venía desde navegación
        if (!numeroMesa) {
          try {
            const mesasRes = await axios.get('http://localhost:8081/api/mesas')
            const mesaActual = mesasRes.data.find(
              (m) => String(m.id) === String(id)
            )
            if (mesaActual) setNumeroMesa(mesaActual.numero)
          } catch (err) {
            console.error('Error al cargar número de mesa:', err)
          }
        }

        // Consultar pedido abierto para esta mesa
        try {
          const resp = await axios.get(
            `http://localhost:8081/api/pedidos/mesa/${id}`
          )

          if (resp.data && resp.data.id != null) {
            idPedidoEncontrado = resp.data.id
            setPedidoId(idPedidoEncontrado)
          } else {
            setPedidoId(null)
          }
        } catch (err) {
          console.error('Error al consultar pedido abierto:', err.response || err)
          setPedidoId(null)
        }

        // Si existe un pedido, cargar sus líneas
        if (idPedidoEncontrado) {
          await cargarDetallesPedido(idPedidoEncontrado)
        } else {
          setDetalles([])
        }

        // Cargar catálogo de productos
        try {
          const prodRes = await axios.get('http://localhost:8081/api/productos')
          const productosArray = Array.isArray(prodRes.data)
            ? prodRes.data
            : prodRes.data?.content || []
          setCatalogo(productosArray)
        } catch (err) {
          console.error('Error al cargar catálogo:', err)
          alert('Error al cargar el catálogo de productos')
        }

      } catch (err) {
        console.error('Error general al cargar pantalla:', err)
        alert('Error al cargar el pedido de la mesa')
      }

      setLoading(false)
    }

    init()
  }, [id, numeroMesa])

  // ======================================
  // AÑADIR PRODUCTO A LA CUENTA
  // ======================================
  const añadirProducto = (producto) => {
    setDetalles((prev) => {
      const idx = prev.findIndex(d => d.producto?.id === producto.id)

      // Si ya existe, aumentar cantidad
      if (idx !== -1) {
        const copia = [...prev]
        const linea = copia[idx]
        const nuevaCantidad = (linea.cantidad || 1) + 1

        copia[idx] = {
          ...linea,
          cantidad: nuevaCantidad,
          subtotal: (linea.producto?.precio || producto.precio) * nuevaCantidad,
        }

        return copia
      }

      // Si no existe la línea, crearla
      return [
        ...prev,
        {
          id: null, // nueva línea
          producto: {
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
          },
          cantidad: 1,
          subtotal: producto.precio,
        },
      ]
    })
  }

  // ======================================
  // ELIMINAR UNA LÍNEA DE LA CUENTA
  // ======================================
  const eliminarDetalle = async (indice) => {
    const detalle = detalles[indice]

    // Si la línea no existe en BD, solo quitarla del estado
    if (!detalle?.id) {
      setDetalles(prev => prev.filter((_, i) => i !== indice))
      return
    }

    try {
      await axios.delete(
        `http://localhost:8081/api/pedido-detalle/${detalle.id}`
      )

      setDetalles(prev => prev.filter((_, i) => i !== indice))
    } catch (err) {
      console.error('Error al eliminar detalle en backend:', err.response || err)
      alert('No se ha podido eliminar el producto en el servidor')
    }
  }

  // ======================================
  // GUARDAR MESA (crear pedido nuevo + guardar líneas nuevas)
  // ======================================
  const guardarMesa = async () => {
    try {
      let idPedido = pedidoId

      // Crear pedido si no existía
      if (!idPedido) {
        const respAbrir = await axios.post(
          'http://localhost:8081/api/pedidos/abrir',
          null,
          { params: { idMesa: id } }
        )

        if (respAbrir.data && respAbrir.data.id != null) {
          idPedido = respAbrir.data.id
          setPedidoId(idPedido)
        } else {
          alert('No se pudo crear el pedido.')
          return
        }
      }

      // Enviar solo líneas nuevas al backend
      const nuevasLineas = detallesSeguros.filter(
        (d) => !d.id && d.producto?.id
      )

      let respuestas = []

      if (nuevasLineas.length > 0) {
        respuestas = await Promise.all(
          nuevasLineas.map((d) => {
            return axios.post(
              'http://localhost:8081/api/pedido-detalle',
              {
                pedido: { id: idPedido },
                producto: { id: d.producto.id },
                cantidad: d.cantidad || 1,
                subtotal: d.subtotal,
              }
            )
          })
        )

        // Actualizar estado con ids generados
        setDetalles((prev) => {
          const copia = [...prev]
          let indiceRespuesta = 0

          for (let i = 0; i < copia.length; i++) {
            const linea = copia[i]

            if (!linea.id && linea.producto?.id) {
              const data = respuestas[indiceRespuesta]?.data || {}
              indiceRespuesta++

              copia[i] = {
                ...linea,
                id: data.id ?? linea.id,
                cantidad: data.cantidad ?? linea.cantidad,
                subtotal: data.subtotal ?? linea.subtotal,
              }
            }
          }

          return copia
        })
      }

      // Marcar la mesa como ocupada
      await axios.put(`http://localhost:8081/api/mesas/${id}/ocupar`)

      alert('Pedido guardado correctamente')
    } catch (err) {
      console.error('Error al guardar mesa:', err.response || err)
      alert('Error al guardar la mesa')
    }
  }

  // ======================================
  // CREAR PEDIDO PARA LLEVAR A PARTIR DE LA CUENTA
  // ======================================
  const crearPedidoLlevar = async () => {
    if (detallesSeguros.length === 0) {
      alert('La cuenta está vacía.')
      return
    }

    const cliente =
      window.prompt('Nombre del cliente (opcional):', '') || null

    try {
      // Crear pedido base en backend
      const resp = await axios.post(
        'http://localhost:8081/api/pedidos/llevar',
        null,
        { params: { cliente, idMesa: id } }
      )

      const nuevoPedidoId = resp.data?.id
      if (!nuevoPedidoId) {
        alert('El backend no devolvió id de pedido.')
        return
      }

      // Guardar líneas del pedido para llevar
      try {
        await Promise.all(
          detallesSeguros.map((d) => {
            const productoId = d.producto?.id
            if (!productoId) return Promise.resolve()

            return axios.post('http://localhost:8081/api/pedido-detalle', {
              pedido: { id: nuevoPedidoId },
              producto: { id: productoId },
              cantidad: d.cantidad || 1,
            })
          })
        )
      } catch (errLineas) {
        console.error('Error al guardar líneas:', errLineas.response || errLineas)
        alert('Pedido creado, pero con errores en las líneas')
      }

      // Objeto que se enviará a Takeaway (front)
      const pedidoFront = {
        id: nuevoPedidoId,
        cliente: cliente || 'Sin nombre',
        hora: new Date().toISOString(),
        origen: `${nombreZona} ${numeroMesa ?? id}`,
        productos: detallesSeguros.map((d) => ({
          nombre: d.producto?.nombre || '',
          cantidad: d.cantidad || 1,
          precio: Number(getSubtotal(d) / (d.cantidad || 1)),
          nota: d.nota || null,
        })),
        estado: 'pendiente',
      }

      // Limpiar cuenta y navegar a Takeaway
      setDetalles([])
      navigate('/takeaway', { state: { nuevoPedido: pedidoFront } })
    } catch (err) {
      console.error('Error al crear pedido para llevar:', err.response || err)
      alert('No se pudo crear el pedido para llevar')
    }
  }

  // ======================================
  // CERRAR MESA Y LIBERARLA EN BACKEND
  // ======================================
  const cerrarMesa = async () => {
    const confirmar = window.confirm(
      '¿Seguro que quieres cerrar y liberar esta mesa?'
    )
    if (!confirmar) return

    try {
      await axios.put(`http://localhost:8081/api/mesas/${id}/liberar`)
      setDetalles([])
      setPedidoId(null)
      navigate('/mesas')
    } catch (err) {
      console.error('Error al cerrar mesa:', err.response || err)
      alert('No se pudo cerrar la mesa')
    }
  }

  // ======================================
  // GUARDAR NOTA (solo front)
  // ======================================
  const guardarNota = () => {
    if (notaProducto != null) {
      const nuevos = [...detalles]
      nuevos[notaProducto] = {
        ...nuevos[notaProducto],
        nota: notaTexto,
      }
      setDetalles(nuevos)
      setNotaProducto(null)
      setNotaTexto('')
    }
  }

  // ======================================
  // MODIFICAR PRECIO DE UNA LÍNEA
  // ======================================
  const guardarNuevoPrecio = async () => {
    const precioNum = parseFloat(precioNuevo)

    if (isNaN(precioNum) || precioNum <= 0) {
      alert("Introduce un precio válido")
      return
    }

    const linea = detalles[precioProducto]

    // Si la línea es nueva, solo actualizar en front
    if (!linea.id) {
      setDetalles(prev => {
        const nuevos = [...prev]
        nuevos[precioProducto] = {
          ...linea,
          subtotal: precioNum * (linea.cantidad || 1),
        }
        return nuevos
      })

      setPrecioProducto(null)
      setPrecioNuevo('')
      return
    }

    // Actualizar en backend
    try {
      const resp = await axios.put(
        `http://localhost:8081/api/pedido-detalle/${linea.id}/precio`,
        null,
        { params: { precio: precioNum } }
      )

      const data = resp.data

      setDetalles(prev => {
        const nuevos = [...prev]
        nuevos[precioProducto] = {
          ...nuevos[precioProducto],
          subtotal: data.subtotal,
          cantidad: data.cantidad,
        }
        return nuevos
      })
    } catch (err) {
      console.error("Error al actualizar precio:", err.response || err)
      alert("No se pudo actualizar el precio")
    }

    setPrecioProducto(null)
    setPrecioNuevo('')
  }

  // ======================================
  // Añadir o quitar productos para dividir cuenta
  // ======================================
  const toggleDividirProducto = (i) => {
    if (productosDividir.includes(i)) {
      setProductosDividir(productosDividir.filter((x) => x !== i))
    } else {
      setProductosDividir([...productosDividir, i])
    }
  }

  // ======================================
  // Generar ticket en PDF
  // ======================================
  const imprimirTicket = () => {
    if (detalles.length === 0) {
      alert('No hay productos para imprimir')
      return
    }

    const doc = new jsPDF({ unit: 'mm', format: [80, 200] })
    const fecha = new Date().toLocaleString('es-ES')
    let y = 10

    doc.setFontSize(14)
    doc.setFont('helvetica', 'bold')
    doc.text('Restaurante San José', 40, y, { align: 'center' })
    y += 6

    doc.setFontSize(10)
    doc.text(`${nombreZona} ${numeroMesa}`, 40, y, { align: 'center' })
    y += 6

    doc.text('Talavera la Real (Badajoz)', 40, y, { align: 'center' })
    y += 6

    doc.text('----------------------------------------', 40, y, { align: 'center' })
    y += 6

    doc.text(fecha, 40, y, { align: 'center' })
    y += 8

    doc.setFont('courier', 'normal')
    detalles.forEach((d) => {
      const nombreCompleto = d.producto?.nombre || ''
      const nombre =
        nombreCompleto.length > 18
          ? nombreCompleto.slice(0, 18) + '…'
          : nombreCompleto

      const sub = getSubtotal(d)

      doc.text(`${d.cantidad || 1}x ${nombre}`, 10, y)
      doc.text(`${sub.toFixed(2)} €`, 72, y, { align: 'right' })
      y += 5

      if (d.nota) {
        doc.setFontSize(8)
        doc.text(`Nota: ${d.nota}`, 12, y)
        doc.setFontSize(10)
        y += 4
      }
    })

    y += 2
    doc.text('----------------------------------------', 40, y, { align: 'center' })
    y += 6

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(12)
    doc.text('TOTAL', 10, y)
    doc.text(`${total.toFixed(2)} €`, 72, y, { align: 'right' })
    y += 10

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9)
    doc.text('Gracias por su visita', 40, y, { align: 'center' })
    y += 5
    doc.text('Teléfono: 924 44 10 89', 40, y, { align: 'center' })
    y += 5
    doc.text('----------------------------------------', 40, y, { align: 'center' })
    y += 5
    doc.text('Documento sin validez legal', 40, y, { align: 'center' })

    doc.save(`ticket_${zona}_${id}.pdf`)
  }

  // ======================================
  // Construcción de secciones según categorías
  // ======================================
  const NOMBRES_CATEGORIA = {
    racion_pescado: 'Raciones de Pescado',
    racion_carne: 'Raciones de Carne',
    racion_entrante: 'Entrantes',
    racion_variado: 'Variados',
    racion: 'Otras raciones',
    bocadillo: 'Bocadillos',
    bebida: 'Bebidas',
    menu: 'Menús',
  }

  const categoriasEncontradas = [
    ...new Set(catalogo.map((p) => p.categoria)),
  ]

  const secciones = categoriasEncontradas.map((cat) => ({
    clave: cat,
    titulo: NOMBRES_CATEGORIA[cat] || cat,
    productos: catalogo.filter((p) => p.categoria === cat),
  }))

  // ======================================
  // RENDER PRINCIPAL
  // ======================================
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
          maxWidth: '1100px',
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* ENCABEZADO */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2
            className="fw-bold"
            style={{
              fontFamily: "'Playfair Display', serif",
              letterSpacing: '1px',
            }}
          >
            {iconoZona}{' '}
            {nombreZona} {numeroMesa}
          </h2>
          <Link to="/mesas" className="btn btn-outline-light btn-sm">
            ← Volver
          </Link>
        </div>

        {/* CUERPO PRINCIPAL */}
        {loading ? (
          <div className="text-center text-secondary py-5">
            Cargando pedido...
          </div>
        ) : (
          <div className="row g-4">
            
            {/* IZQUIERDA: CUENTA */}
            <motion.div
              className="col-md-5"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h4 className="fw-semibold mb-3">Cuenta actual</h4>

              <div className="list-group text-start mb-3">
                {detalles.length === 0 ? (
                  <div className="text-secondary py-3">
                    No hay productos aún
                  </div>
                ) : (
                  detalles.map((d, i) => (
                    <div
                      key={d.id ?? `${d.producto?.id}-${i}`}
                      className="list-group-item bg-transparent border-secondary text-light d-flex justify-content-between align-items-start"
                    >
                      <div>
                        <span>{d.producto?.nombre}</span>
                        {d.nota && (
                          <div className="text-secondary small">
                            📝 {d.nota}
                          </div>
                        )}
                      </div>

                      <div className="text-end">
                        <span className="fw-semibold me-3">
                          {getSubtotal(d).toFixed(2)} €
                        </span>

                        <button
                          className="btn btn-sm btn-outline-info me-2"
                          onClick={() => setNotaProducto(i)}
                        >
                          🗒️
                        </button>

                        <button
                          className="btn btn-sm btn-outline-warning me-2"
                          onClick={() => setPrecioProducto(i)}
                        >
                          💵
                        </button>

                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => eliminarDetalle(i)}
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <h5 className="text-end fw-bold mb-4">
                Total: {total.toFixed(2)} €
              </h5>

              <div className="d-flex justify-content-center flex-wrap gap-3">
                <motion.button
                  className="btn btn-success px-4 rounded-pill"
                  whileHover={{ scale: 1.05 }}
                  onClick={guardarMesa}
                >
                  💾 Guardar
                </motion.button>

                <motion.button
                  className="btn btn-warning px-4 rounded-pill"
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setMostrarDividir(true)}
                >
                  ➗ Dividir Cuenta
                </motion.button>

                <motion.button
                  className="btn btn-outline-light px-4 rounded-pill"
                  whileHover={{ scale: 1.05 }}
                  onClick={crearPedidoLlevar}
                >
                  🥡 Pedido para llevar
                </motion.button>

                <motion.button
                  className="btn btn-info px-4 rounded-pill"
                  whileHover={{ scale: 1.05 }}
                  onClick={imprimirTicket}
                >
                  🖨️ Imprimir Ticket
                </motion.button>

                <motion.button
                  className="btn btn-danger px-4 rounded-pill"
                  whileHover={{ scale: 1.05 }}
                  onClick={cerrarMesa}
                >
                  💳 Cerrar {zona === 'barra' ? 'Barra' : 'Mesa'}
                </motion.button>
              </div>
            </motion.div>

            {/* DERECHA: LISTA DE PRODUCTOS */}
            <motion.div
              className="col-md-7"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              {secciones.length === 0 ? (
                <div className="text-center text-secondary py-5">
                  No hay productos en el catálogo.
                </div>
              ) : (
                secciones.map((sec) => (
                  <div key={sec.clave} className="mb-4">
                    <h5 className="fw-semibold text-start mb-3">
                      {sec.titulo}
                    </h5>

                    <div
                      className="d-grid gap-3"
                      style={{
                        gridTemplateColumns:
                          'repeat(auto-fit, minmax(140px, 1fr))',
                      }}
                    >
                      {sec.productos.map((item) => (
                        <motion.button
                          key={item.id}
                          className="btn btn-light fw-semibold py-3 rounded-3"
                          style={{
                            fontSize: '0.95rem',
                            transition: 'all 0.2s ease',
                          }}
                          whileHover={{ scale: 1.05 }}
                          onClick={() => añadirProducto(item)}
                        >
                          {item.nombre}
                          <br />
                          <small className="text-secondary">
                            {Number(item.precio ?? 0).toFixed(2)} €
                          </small>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </motion.div>
          </div>
        )}
      </motion.div>

      {/* MODAL NOTA */}
      {notaProducto != null && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{ background: 'rgba(0,0,0,0.7)', zIndex: 1000 }}
        >
          <div
            className="bg-light text-dark p-4 rounded-3"
            style={{ width: '350px' }}
          >
            <h5 className="fw-bold mb-3">Añadir nota</h5>

            <textarea
              value={notaTexto}
              onChange={(e) => setNotaTexto(e.target.value)}
              className="form-control mb-3"
              rows="3"
              placeholder="Ej: sin cebolla, poco hecho..."
            ></textarea>

            <div className="d-flex justify-content-end gap-2">
              <button
                className="btn btn-secondary"
                onClick={() => setNotaProducto(null)}
              >
                Cancelar
              </button>

              <button className="btn btn-primary" onClick={guardarNota}>
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL MODIFICAR PRECIO */}
      {precioProducto != null && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{ background: 'rgba(0,0,0,0.7)', zIndex: 1000 }}
        >
          <div
            className="bg-light text-dark p-4 rounded-3"
            style={{ width: '350px' }}
          >
            <h5 className="fw-bold mb-3">Modificar precio</h5>

            <input
              type="number"
              step="0.10"
              className="form-control mb-3"
              placeholder="Nuevo precio (€)"
              value={precioNuevo}
              onChange={(e) => setPrecioNuevo(e.target.value)}
            />

            <div className="d-flex justify-content-end gap-2">
              <button
                className="btn btn-secondary"
                onClick={() => setPrecioProducto(null)}
              >
                Cancelar
              </button>

              <button
                className="btn btn-primary"
                onClick={guardarNuevoPrecio}
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DIVIDIR CUENTA */}
      {mostrarDividir && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{ background: 'rgba(0,0,0,0.7)', zIndex: 1000 }}
        >
          <div
            className="bg-light text-dark p-4 rounded-3"
            style={{ width: '400px', maxHeight: '80vh', overflowY: 'auto' }}
          >
            <h5 className="fw-bold mb-3">Dividir cuenta</h5>

            {detalles.map((d, i) => (
              <div
                key={d.id ?? `${d.producto?.id}-${i}`}
                className="form-check mb-2"
              >
                <input
                  type="checkbox"
                  className="form-check-input"
                  id={`prod-${d.id ?? `${d.producto?.id}-${i}`}`}
                  checked={productosDividir.includes(i)}
                  onChange={() => toggleDividirProducto(i)}
                />

                <label
                  htmlFor={`prod-${d.id ?? `${d.producto?.id}-${i}`}`}
                  className="form-check-label"
                >
                  {d.producto?.nombre} — {getSubtotal(d).toFixed(2)} €
                </label>
              </div>
            ))}

            <div className="d-flex justify-content-end gap-2 mt-3">
              <button
                className="btn btn-secondary"
                onClick={() => setMostrarDividir(false)}
              >
                Cancelar
              </button>

              <button
                className="btn btn-primary"
                onClick={() => {
                  if (productosDividir.length === 0) {
                    alert("Selecciona al menos un producto")
                    return
                  }

                  // Eliminar líneas seleccionadas (solo front)
                  setDetalles(prev =>
                    prev.filter((_, idx) => !productosDividir.includes(idx))
                  )

                  alert("Líneas eliminadas correctamente")

                  setMostrarDividir(false)
                  setProductosDividir([])
                }}
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}

    </main>
  )
}
