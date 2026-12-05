package com.restaurante.restaurante_sanjose.controller;

import com.restaurante.restaurante_sanjose.dto.RegistroClienteDTO;
import com.restaurante.restaurante_sanjose.entity.Usuario;
import com.restaurante.restaurante_sanjose.repository.UsuarioRepository;

import java.time.LocalDateTime;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

	private final AuthenticationManager authenticationManager;
	private final UsuarioRepository usuarioRepository;

	public AuthController(AuthenticationManager authenticationManager, UsuarioRepository usuarioRepository) {
		this.authenticationManager = authenticationManager;
		this.usuarioRepository = usuarioRepository;
	}

	@PostMapping("/login")
	public ResponseEntity<?> login(@RequestBody LoginRequest request) {

		UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(request.getUsuario(),
				request.getContrasena());

		Authentication auth = authenticationManager.authenticate(authToken);

		Usuario usuario = usuarioRepository.findByUsuario(request.getUsuario()).orElseThrow();

		LoginResponse resp = new LoginResponse(usuario.getId(), usuario.getUsuario(), usuario.getRol());

		return ResponseEntity.ok(resp);
	}

	// Registro de CLIENTES (jefe y camarero se crean a mano en BD)
	@PostMapping("/registro-cliente")
	public ResponseEntity<?> registrarCliente(@RequestBody RegistroClienteDTO dto) {

		// Comprobar si el usuario ya existe
		if (usuarioRepository.existsByUsuario(dto.getUsuario())) {
			return ResponseEntity.badRequest().body(Map.of("mensaje", "El usuario ya existe"));
		}

		Usuario u = new Usuario();
		u.setNombre(dto.getNombre());
		u.setUsuario(dto.getUsuario());
		// Si usas NoOpPasswordEncoder, se guarda tal cual.
		u.setContrasena(dto.getContrasena());

		// FORZAMOS SIEMPRE EL ROL CLIENTE
		u.setRol("cliente");

		try {
			u.setFechaRegistro(LocalDateTime.now());
		} catch (Exception ignored) {
		}

		usuarioRepository.save(u);

		return ResponseEntity.ok(Map.of("mensaje", "Registro de cliente completado correctamente"));
	}

	// DTOs internos

	public static class LoginRequest {
		private String usuario;
		private String contrasena;

		public String getUsuario() {
			return usuario;
		}

		public void setUsuario(String usuario) {
			this.usuario = usuario;
		}

		public String getContrasena() {
			return contrasena;
		}

		public void setContrasena(String contrasena) {
			this.contrasena = contrasena;
		}
	}

	public static class LoginResponse {
		private Long id;
		private String usuario;
		private String rol;

		public LoginResponse(Long id, String usuario, String rol) {
			this.id = id;
			this.usuario = usuario;
			this.rol = rol;
		}

		public Long getId() {
			return id;
		}

		public String getUsuario() {
			return usuario;
		}

		public String getRol() {
			return rol;
		}
	}
}
