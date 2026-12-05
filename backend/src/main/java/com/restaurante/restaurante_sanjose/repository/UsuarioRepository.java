package com.restaurante.restaurante_sanjose.repository;

import java.util.Optional;

import com.restaurante.restaurante_sanjose.entity.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;


public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    Optional<Usuario> findByUsuario(String usuario);
    boolean existsByUsuario(String usuario);

}