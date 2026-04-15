package com.api.antecedentes.service;

import com.api.antecedentes.dto.CriminalRecordResponse;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class AntecedentesServiceTest {

    @Autowired
    private AntecedentesService service;

    @Test
    void testConsultarPorCpfValido() {
        // CPF válido gerado para teste
        String cpfValido = "12345678909";
        CriminalRecordResponse response = service.consultarPorCpf(cpfValido);
        assertNotNull(response);
        assertEquals(cpfValido, response.getCpf());
        assertEquals("Nada Consta", response.getStatus());
    }

    @Test
    void testConsultarPorCpfInvalido() {
        CriminalRecordResponse response = service.consultarPorCpf("123");
        assertEquals("ERRO", response.getStatus());
        assertEquals("CPF inválido.", response.getMessage());
    }

    @Test
    void testConsultarPorNomeValido() {
        CriminalRecordResponse response = service.consultarPorNome("João da Silva");
        assertNotNull(response);
        assertEquals("JOÃO DA SILVA", response.getName());
    }
}
