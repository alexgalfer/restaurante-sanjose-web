package com.restaurante.restaurante_sanjose.service;

import com.restaurante.restaurante_sanjose.entity.Usuario;
import com.restaurante.restaurante_sanjose.repository.UsuarioRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final UsuarioRepository usuarioRepository;

    public CustomUserDetailsService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Usuario u = usuarioRepository.findByUsuario(username)
                .orElseThrow(() -> new UsernameNotFoundException("Usuario no encontrado"));

        String roleSpring = "ROLE_" + u.getRol().toUpperCase();

        return org.springframework.security.core.userdetails.User
                .withUsername(u.getUsuario())
                .password(u.getContrasena())   
                .authorities(roleSpring)
                .build();
    }
}