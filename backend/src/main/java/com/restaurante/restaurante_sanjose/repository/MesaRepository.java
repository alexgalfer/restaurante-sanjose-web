package com.restaurante.restaurante_sanjose.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.restaurante.restaurante_sanjose.entity.Mesa;

public interface MesaRepository extends JpaRepository<Mesa, Long> {
}