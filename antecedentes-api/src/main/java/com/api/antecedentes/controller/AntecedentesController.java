package com.api.antecedentes.controller;

import com.api.antecedentes.dto.CriminalRecordResponse;
import com.api.antecedentes.service.AntecedentesService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/antecedentes")
public class AntecedentesController {

    private final AntecedentesService service;

    public AntecedentesController(AntecedentesService service) {
        this.service = service;
    }

    @GetMapping("/cpf/{cpf}")
    public ResponseEntity<CriminalRecordResponse> getByCpf(@PathVariable String cpf) {
        return ResponseEntity.ok(service.consultarPorCpf(cpf));
    }

    @GetMapping("/nome")
    public ResponseEntity<CriminalRecordResponse> getByNome(@RequestParam String nome) {
        return ResponseEntity.ok(service.consultarPorNome(nome));
    }

    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("API de Antecedentes Criminais está online.");
    }
}
