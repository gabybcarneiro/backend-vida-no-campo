package com.api.antecedentes.service;

import com.api.antecedentes.dto.CriminalRecordResponse;
import com.api.antecedentes.model.RecordStatus;
import org.springframework.stereotype.Service;

import java.util.Random;

@Service
public class AntecedentesService {

    /**
     * Consulta antecedentes pelo CPF.
     * Em uma aplicação real, este método faria uma chamada via HTTP para um serviço governamental
     * como o do ConectaGov (SINIC/Polícia Federal) ou utilizaria um serviço de terceiro.
     */
    public CriminalRecordResponse consultarPorCpf(String cpf) {
        if (!isCpfValido(cpf)) {
            return new CriminalRecordResponse(null, cpf, "ERRO", "Sistema Central", "CPF inválido.");
        }
        String cleanCpf = cpf.replaceAll("[^0-9]", "");

        // Simulação de lógica de consulta
        // Nota: APIs oficiais geralmente exigem certificados digitais e convênios.
        return simulateApiCall("Cidadão Exemplo", cleanCpf);
    }

    /**
     * Consulta antecedentes pelo Nome Completo.
     */
    public CriminalRecordResponse consultarPorNome(String nome) {
        if (nome == null || nome.trim().length() < 5) {
            return new CriminalRecordResponse(nome, null, "ERRO", "Sistema Central", "Nome muito curto ou inválido.");
        }

        return simulateApiCall(nome.toUpperCase(), "000.000.000-00");
    }

    /**
     * Valida CPF utilizando o algoritmo de dígitos verificadores.
     */
    private boolean isCpfValido(String cpf) {
        if (cpf == null) return false;
        String cleanCpf = cpf.replaceAll("[^0-9]", "");
        if (cleanCpf.length() != 11 || cleanCpf.matches("(\\d)\\1{10}")) return false;

        try {
            int d1 = 0, d2 = 0;
            int digit1, digit2, rest;
            int nDigit;

            for (int nCount = 1; nCount < cleanCpf.length() - 1; nCount++) {
                nDigit = Integer.parseInt(cleanCpf.substring(nCount - 1, nCount));
                d1 = d1 + (11 - nCount) * nDigit;
                d2 = d2 + (12 - nCount) * nDigit;
            }

            rest = (d1 % 11);
            if (rest < 2) digit1 = 0;
            else digit1 = 11 - rest;

            d2 = d2 + 2 * digit1;
            rest = (d2 % 11);
            if (rest < 2) digit2 = 0;
            else digit2 = 11 - rest;

            String expectedDigit = cleanCpf.substring(cleanCpf.length() - 2);
            String realDigit = String.valueOf(digit1) + String.valueOf(digit2);

            return expectedDigit.equals(realDigit);
        } catch (Exception e) {
            return false;
        }
    }

    private CriminalRecordResponse simulateApiCall(String nome, String cpf) {
        // Simula uma resposta positiva (Nada Consta) na maioria dos casos
        // Em um ambiente real, aqui estaria a integração com RestTemplate ou WebClient
        // Exemplo:
        // CriminalRecordResponse response = restTemplate.getForObject(GOV_API_URL + cpf, CriminalRecordResponse.class);

        String status = RecordStatus.NADA_CONSTA.getDescription();
        String message = "Não foram encontrados registros criminais para os dados informados até a presente data.";

        // Pequena chance de simular um "Consta" para fins de demonstração
        if (nome.contains("TESTE") || cpf.endsWith("000")) {
            status = RecordStatus.CONSTA.getDescription();
            message = "Existem registros que impedem a emissão automática. Procure um posto da Polícia Federal.";
        }

        return new CriminalRecordResponse(nome, cpf, status, "Departamento de Polícia Federal - SINIC", message);
    }
}
