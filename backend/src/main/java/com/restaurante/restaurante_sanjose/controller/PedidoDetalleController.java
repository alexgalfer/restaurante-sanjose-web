package com.restaurante.restaurante_sanjose.controller;

import com.restaurante.restaurante_sanjose.entity.Pedido;
import com.restaurante.restaurante_sanjose.entity.PedidoDetalle;
import com.restaurante.restaurante_sanjose.entity.Producto;
import com.restaurante.restaurante_sanjose.repository.PedidoDetalleRepository;
import com.restaurante.restaurante_sanjose.repository.PedidoRepository;
import com.restaurante.restaurante_sanjose.repository.ProductoRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/pedido-detalle")
@CrossOrigin(origins = "*")
public class PedidoDetalleController {

	@Autowired
	private PedidoDetalleRepository detalleRepo;

	@Autowired
	private PedidoRepository pedidoRepo;

	@Autowired
	private ProductoRepository productoRepo;

	// Crear un detalle nuevo (añadir un producto a un pedido)
	@PostMapping
	public ResponseEntity<?> crearDetalle(@RequestBody PedidoDetalle detalleRequest) {

		// Validar que vienen IDs
		if (detalleRequest.getPedido() == null || detalleRequest.getPedido().getId() == null) {
			return ResponseEntity.badRequest().body("Falta el id del pedido");
		}
		if (detalleRequest.getProducto() == null || detalleRequest.getProducto().getId() == null) {
			return ResponseEntity.badRequest().body("Falta el id del producto");
		}

		// Validar pedido
		Pedido pedido = pedidoRepo.findById(detalleRequest.getPedido().getId()).orElse(null);
		if (pedido == null) {
			return ResponseEntity.badRequest().body("Pedido no existe");
		}

		// Validar producto
		Producto producto = productoRepo.findById(detalleRequest.getProducto().getId()).orElse(null);
		if (producto == null) {
			return ResponseEntity.badRequest().body("Producto no existe");
		}

		// Cantidad segura
		Integer cantidad = detalleRequest.getCantidad();
		if (cantidad == null || cantidad <= 0) {
			cantidad = 1;
		}

		// Crear objeto detalle REAL
		PedidoDetalle nuevo = new PedidoDetalle();
		nuevo.setPedido(pedido);
		nuevo.setProducto(producto);
		nuevo.setCantidad(cantidad);

		// Calcular subtotal
		// Si viene subtotal desde el front, usarlo
		if (detalleRequest.getSubtotal() != null && detalleRequest.getSubtotal() > 0) {
			nuevo.setSubtotal(detalleRequest.getSubtotal());
		} else {
			Double precio = producto.getPrecio() != null ? producto.getPrecio() : 0.0;
			nuevo.setSubtotal(precio * cantidad);
		}

		PedidoDetalle guardado = detalleRepo.save(nuevo);

		// Recalcular total del pedido
		double total = detalleRepo.totalByPedido(pedido.getId());
		pedido.setTotal(total);
		pedidoRepo.save(pedido);

		Map<String, Object> dto = new HashMap<>();
		dto.put("id", guardado.getId());
		dto.put("cantidad", guardado.getCantidad());
		dto.put("subtotal", guardado.getSubtotal());
		dto.put("productoId", guardado.getProducto().getId());

		return ResponseEntity.ok(dto);
	}

	// Borrar un detalle
	@DeleteMapping("/{id}")
	public ResponseEntity<?> eliminarDetalle(@PathVariable Long id) {

		PedidoDetalle detalle = detalleRepo.findById(id).orElse(null);
		if (detalle == null) {
			return ResponseEntity.badRequest().body("Detalle no encontrado");
		}

		Long idPedido = detalle.getPedido().getId();

		detalleRepo.delete(detalle);

		// Recalcular total del pedido
		double total = detalleRepo.totalByPedido(idPedido);
		Pedido pedido = pedidoRepo.findById(idPedido).orElse(null);
		if (pedido != null) {
			pedido.setTotal(total);
			pedidoRepo.save(pedido);
		}

		return ResponseEntity.ok("Detalle eliminado");
	}

	// Borrar todos los detalles de un pedido concreto
	@DeleteMapping("/pedido/{idPedido}")
	public ResponseEntity<?> eliminarDetallesPorPedido(@PathVariable Long idPedido) {

		// Comprobamos que el pedido existe
		Pedido pedido = pedidoRepo.findById(idPedido).orElse(null);
		if (pedido == null) {
			return ResponseEntity.badRequest().body("Pedido no encontrado");
		}

		// Borramos todos los detalles del pedido
		detalleRepo.deleteByPedido_Id(idPedido);

		// Recalculamos el total del pedido (quedará a 0.0 si no hay líneas)
		Double total = detalleRepo.totalByPedido(idPedido);
		if (total == null) {
			total = 0.0;
		}
		pedido.setTotal(total);
		pedidoRepo.save(pedido);

		return ResponseEntity.ok("Detalles del pedido " + idPedido + " eliminados");
	}

	// Actualizar el precio de UNA línea del pedido (solo cambia subtotal)
	@PutMapping("/{id}/precio")
	public ResponseEntity<?> actualizarPrecio(@PathVariable Long id, @RequestParam Double precio) {

		PedidoDetalle detalle = detalleRepo.findById(id).orElse(null);

		if (detalle == null) {
			return ResponseEntity.badRequest().body("Detalle no encontrado");
		}

		if (precio == null || precio <= 0) {
			return ResponseEntity.badRequest().body("Precio inválido");
		}

		// Cantidad original
		int cantidad = detalle.getCantidad() != null ? detalle.getCantidad() : 1;

		detalle.setSubtotal(precio * cantidad);

		detalleRepo.save(detalle);

		Long idPedido = detalle.getPedido().getId();
		Double total = detalleRepo.totalByPedido(idPedido);
		if (total == null)
			total = 0.0;

		Pedido pedido = pedidoRepo.findById(idPedido).orElse(null);
		if (pedido != null) {
			pedido.setTotal(total);
			pedidoRepo.save(pedido);
		}

		// Devolver datos actualizados
		Map<String, Object> dto = new HashMap<>();
		dto.put("id", detalle.getId());
		dto.put("cantidad", detalle.getCantidad());
		dto.put("subtotal", detalle.getSubtotal());
		dto.put("productoId", detalle.getProducto().getId());

		return ResponseEntity.ok(dto);
	}

	// Detalles por pedido
	@GetMapping("/pedido/{idPedido}")
	public List<PedidoDetalle> getDetallesPorPedido(@PathVariable Long idPedido) {
		List<PedidoDetalle> lista = detalleRepo.findByPedido_Id(idPedido);
		System.out.println("🔵 getDetallesPorPedido(" + idPedido + ") devuelve " + lista.size() + " filas");
		return lista;
	}
}
