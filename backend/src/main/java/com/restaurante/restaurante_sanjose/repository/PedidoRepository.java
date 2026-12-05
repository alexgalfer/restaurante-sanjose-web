package com.restaurante.restaurante_sanjose.repository;

import com.restaurante.restaurante_sanjose.entity.Pedido;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PedidoRepository extends JpaRepository<Pedido, Long> {

    // Último pedido (por id) de una mesa
    Optional<Pedido> findFirstByMesa_IdOrderByIdDesc(Long idMesa);
}