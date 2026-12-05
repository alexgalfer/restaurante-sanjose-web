package com.restaurante.restaurante_sanjose.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.restaurante.restaurante_sanjose.entity.PedidoDetalle;

public interface PedidoDetalleRepository extends JpaRepository<PedidoDetalle, Long> {

    
    List<PedidoDetalle> findByPedido_Id(Long idPedido);

    @Query("SELECT COALESCE(SUM(d.subtotal),0) FROM PedidoDetalle d WHERE d.pedido.id = :idPedido")
    Double totalByPedido(@Param("idPedido") Long idPedido);
    
    void deleteByPedido_Id(Long idPedido);
}