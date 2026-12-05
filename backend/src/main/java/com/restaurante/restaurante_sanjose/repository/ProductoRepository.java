package com.restaurante.restaurante_sanjose.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.restaurante.restaurante_sanjose.entity.Producto;

public interface ProductoRepository extends JpaRepository<Producto, Long> {

    // Para usar en la carta por categorías (racion_pescado, bocadillo, bebida, etc.)
    List<Producto> findByCategoriaOrderByNombreAsc(String categoria);
}