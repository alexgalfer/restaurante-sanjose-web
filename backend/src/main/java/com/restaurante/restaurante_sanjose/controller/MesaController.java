package com.restaurante.restaurante_sanjose.controller;

import com.restaurante.restaurante_sanjose.repository.MesaRepository;
import com.restaurante.restaurante_sanjose.entity.Mesa;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/mesas")
@CrossOrigin(origins = "http://localhost:5173")
public class MesaController {

	@Autowired
	private MesaRepository mesaRepository;

	// Listar mesa
	@GetMapping
	public List<Map<String, Object>> listarMesas() {
		List<Mesa> mesas = mesaRepository.findAll();
		List<Map<String, Object>> resultado = new ArrayList<>();

		for (Mesa mesa : mesas) {
			Map<String, Object> datosMesa = new HashMap<>();
			datosMesa.put("id", mesa.getId());
			datosMesa.put("numero", mesa.getNumero());

			String zona = mesa.getZona() != null ? mesa.getZona().name().toLowerCase() : null;
			datosMesa.put("zona", zona);

			String estado = mesa.getEstado() != null ? mesa.getEstado().name().toLowerCase()
					: Mesa.Estado.libre.name().toLowerCase();

			datosMesa.put("estado", estado);

			resultado.add(datosMesa);
		}

		return resultado;
	}

	// Liberar mesa
	@PutMapping("/{id}/liberar")
	public ResponseEntity<?> liberarMesa(@PathVariable Long id) {
		Mesa mesa = mesaRepository.findById(id).orElse(null);
		if (mesa == null) {
			return ResponseEntity.badRequest().body("Mesa no encontrada");
		}

		mesa.setEstado(Mesa.Estado.libre);
		mesaRepository.save(mesa);

		return ResponseEntity.ok("Mesa liberada correctamente");
	}

	// Marcar mesa como OCUPADA (cuando se guarda la cuenta)
	@PutMapping("/{id}/ocupar")
	public ResponseEntity<?> ocuparMesa(@PathVariable Long id) {
		Mesa mesa = mesaRepository.findById(id).orElse(null);
		if (mesa == null) {
			return ResponseEntity.badRequest().body("Mesa no encontrada");
		}

		mesa.setEstado(Mesa.Estado.ocupada);
		mesaRepository.save(mesa);

		return ResponseEntity.ok("Mesa marcada como ocupada");
	}
}