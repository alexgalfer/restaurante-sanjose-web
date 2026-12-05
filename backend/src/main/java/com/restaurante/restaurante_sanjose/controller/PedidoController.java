package com.restaurante.restaurante_sanjose.controller;

import com.restaurante.restaurante_sanjose.entity.Mesa;
import com.restaurante.restaurante_sanjose.entity.Pedido;
import com.restaurante.restaurante_sanjose.repository.MesaRepository;
import com.restaurante.restaurante_sanjose.repository.PedidoDetalleRepository;
import com.restaurante.restaurante_sanjose.repository.PedidoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/pedidos")
@CrossOrigin(origins = "*")
public class PedidoController {

    @Autowired
    private PedidoRepository pedidoRepo;

    @Autowired
    private MesaRepository mesaRepo;

    @Autowired
    private PedidoDetalleRepository detalleRepo;

 // Abrir pedido para mesa (reutiliza si ya hay uno abierto)
    @PostMapping("/abrir")
    public ResponseEntity<?> abrirPedido(@RequestParam Long idMesa) {

        // 1️⃣ Comprobar que la mesa existe
        Mesa mesa = mesaRepo.findById(idMesa).orElse(null);
        if (mesa == null) {
            return ResponseEntity.badRequest().body("La mesa no existe");
        }

        // 2️⃣ Siempre que se abre/reutiliza un pedido, la mesa pasa a OCUPADA
        mesa.setEstado(Mesa.Estado.ocupada);
        mesaRepo.save(mesa);

        // 3️⃣ Buscar el ÚLTIMO pedido que se ha hecho para esa mesa
        Optional<Pedido> ultimoOpt =
                pedidoRepo.findFirstByMesa_IdOrderByIdDesc(idMesa);

        if (ultimoOpt.isPresent()) {
            Pedido ultimo = ultimoOpt.get();

            // Si NO está entregado, lo reutilizamos
            if (ultimo.getEstado() != Pedido.Estado.entregado) {
                Long idPedido = ultimo.getId();
                System.out.println("ℹ️ Reutilizando pedido " + idPedido + " para mesa " + idMesa);

                Map<String, Object> dto = new HashMap<>();
                dto.put("id", idPedido);
                return ResponseEntity.ok(dto);
            }
        }

        // 4Si no hay pedido o el último está entregado, creamos uno nuevo
        Pedido pedido = new Pedido();
        pedido.setMesa(mesa);
        pedido.setTipo(Pedido.Tipo.mesa);
        pedido.setEstado(Pedido.Estado.pendiente);
        pedido.setHora(LocalDateTime.now());
        pedido.setTotal(0.0);

        Pedido guardado = pedidoRepo.save(pedido);

        System.out.println("🆕 Creando pedido nuevo " + guardado.getId() + " para mesa " + idMesa);

        Map<String, Object> dto = new HashMap<>();
        dto.put("id", guardado.getId());
        return ResponseEntity.ok(dto);
    }
    @PostMapping("/llevar")
    public ResponseEntity<?> pedidoParaLlevar(
            @RequestParam(required = false) String cliente,
            @RequestParam(required = false) Long idMesa) {

        Pedido pedido = new Pedido();

        if (idMesa != null) {
            Mesa mesa = mesaRepo.findById(idMesa).orElse(null);
            if (mesa != null) {
                // Asociar el pedido a la mesa
                pedido.setMesa(mesa);

                // Marcar mesa como ocupada
                mesa.setEstado(Mesa.Estado.ocupada);
                mesaRepo.save(mesa);
            } else {
                pedido.setMesa(null);
            }
        } else {
            pedido.setMesa(null);
        }

        pedido.setTipo(Pedido.Tipo.llevar);
        pedido.setCliente(cliente);
        pedido.setEstado(Pedido.Estado.pendiente);
        pedido.setHora(LocalDateTime.now());
        pedido.setTotal(0.0);

        Pedido guardado = pedidoRepo.save(pedido);

        Map<String, Object> dto = new HashMap<>();
        dto.put("id", guardado.getId());

        return ResponseEntity.ok(dto);
    }

    // Obtener pedido por id
    @GetMapping("/{id}")
    public ResponseEntity<?> getPedido(@PathVariable Long id) {
        return pedidoRepo.findById(id)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElse(ResponseEntity.badRequest().body("Pedido no encontrado"));
    }

    // Cambiar estado
    @PutMapping("/{id}/estado")
    public ResponseEntity<?> cambiarEstado(
            @PathVariable Long id,
            @RequestParam Pedido.Estado estado) {

        Pedido pedido = pedidoRepo.findById(id).orElse(null);
        if (pedido == null) return ResponseEntity.badRequest().body("Pedido no encontrado");

        pedido.setEstado(estado);
        pedidoRepo.save(pedido);

        return ResponseEntity.ok("Estado actualizado correctamente");
    }

 // Cerrar pedido
    @PutMapping("/{id}/cerrar")
    public ResponseEntity<?> cerrarPedido(@PathVariable Long id) {
        try {
            Pedido pedido = pedidoRepo.findById(id).orElse(null);
            if (pedido == null) {
                return ResponseEntity.badRequest().body("Pedido no encontrado");
            }

            pedido.setEstado(Pedido.Estado.entregado);
            pedidoRepo.save(pedido);

            return ResponseEntity.ok("Pedido cerrado correctamente");

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error al cerrar pedido: " + e.getMessage());
        }
    }

 // Obtener pedido ACTIVO de una mesa (solo devolvemos el id)
    @GetMapping("/mesa/{idMesa}")
    public ResponseEntity<?> pedidoAbiertoDeMesa(@PathVariable Long idMesa) {

        Optional<Pedido> ultimoOpt =
                pedidoRepo.findFirstByMesa_IdOrderByIdDesc(idMesa);

        if (ultimoOpt.isEmpty()) {
            System.out.println("🟡 No hay ningún pedido para mesa " + idMesa);
            return ResponseEntity.ok(null);
        }

        Pedido ultimo = ultimoOpt.get();

        // Si el último pedido está ENTREGADO, lo consideramos cerrado
        if (ultimo.getEstado() == Pedido.Estado.entregado) {
            System.out.println("🟡 El último pedido de la mesa " + idMesa + " está entregado");
            return ResponseEntity.ok(null);
        }

        Long idPedido = ultimo.getId();
        System.out.println("🔵 Pedido abierto para mesa " + idMesa + ": " + idPedido);

        Map<String, Object> dto = new HashMap<>();
        dto.put("id", idPedido);
        return ResponseEntity.ok(dto);
    }
}

