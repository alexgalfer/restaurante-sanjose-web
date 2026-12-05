package com.restaurante.restaurante_sanjose.service;

import com.restaurante.restaurante_sanjose.entity.Producto;
import com.restaurante.restaurante_sanjose.repository.ProductoRepository;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

@Service
public class ProductoService {

    private final ProductoRepository productoRepository;

    public ProductoService(ProductoRepository productoRepository) {
        this.productoRepository = productoRepository;
    }

    public List<Producto> listar() {
        return productoRepository.findAll();
    }

    public Optional<Producto> porId(Long id) {
        return productoRepository.findById(id);
    }

    public Producto guardar(Producto producto) {
        return productoRepository.save(producto);
    }

    public void eliminar(Long id) {
        productoRepository.deleteById(id);
    }
    
    public List<Producto> obtenerDestacados() {
        // raciones que quieres destacar
        List<Long> idsDestacadas = Arrays.asList(1L, 2L, 11L, 12L);
        return productoRepository.findAllById(idsDestacadas);
    }

    // listar por categoría (para Carta y TPV)
    public List<Producto> listarPorCategoria(String categoria) {
        return productoRepository.findByCategoriaOrderByNombreAsc(categoria);
    }
}