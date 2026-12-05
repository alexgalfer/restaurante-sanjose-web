package com.restaurante.restaurante_sanjose.controller;

import com.restaurante.restaurante_sanjose.entity.Producto;
import com.restaurante.restaurante_sanjose.service.ProductoService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/productos")
@CrossOrigin(origins = "http://localhost:5173")
public class ProductoController {

	private final ProductoService productoService;

	public ProductoController(ProductoService productoService) {
		this.productoService = productoService;
	}

	// Listar todos los productos
	@GetMapping
	public List<Producto> listar() {
		return productoService.listar();
	}

	// Buscar producto por id
	@GetMapping("/{id}")
	public ResponseEntity<Producto> obtenerPorId(@PathVariable Long id) {
		return productoService.porId(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
	}

	// Crear nuevo producto
	@PostMapping
	public ResponseEntity<Producto> crear(@RequestBody Producto producto) {
		Producto nuevo = productoService.guardar(producto);
		return ResponseEntity.ok(nuevo);
	}

	@PutMapping("/{id}")
	public ResponseEntity<Producto> actualizar(@PathVariable Long id, @RequestBody Producto producto) {
		return productoService.porId(id).map(p -> {
			p.setNombre(producto.getNombre());
			p.setPrecio(producto.getPrecio());
			p.setCategoria(producto.getCategoria());
			p.setDescripcion(producto.getDescripcion()); 
			Producto actualizado = productoService.guardar(p);
			return ResponseEntity.ok(actualizado);
		}).orElse(ResponseEntity.notFound().build());
	}

	// Eliminar producto
	@DeleteMapping("/{id}")
	public ResponseEntity<Void> eliminar(@PathVariable Long id) {
		if (productoService.porId(id).isPresent()) {
			productoService.eliminar(id);
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.notFound().build();
	}

	@GetMapping("/destacados")
	public List<Producto> getDestacados() {
		return productoService.obtenerDestacados();
	}
}
