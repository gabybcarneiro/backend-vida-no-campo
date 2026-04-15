package com.api.antecedentes.dto;

import java.time.LocalDateTime;

public class CriminalRecordResponse {
    private String name;
    private String cpf;
    private String status; // "NADA CONSTA" or "CONSTA"
    private String source;
    private LocalDateTime consultationDate;
    private String message;

    public CriminalRecordResponse() {}

    public CriminalRecordResponse(String name, String cpf, String status, String source, String message) {
        this.name = name;
        this.cpf = cpf;
        this.status = status;
        this.source = source;
        this.consultationDate = LocalDateTime.now();
        this.message = message;
    }

    // Getters and Setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getCpf() { return cpf; }
    public void setCpf(String cpf) { this.cpf = cpf; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }

    public LocalDateTime getConsultationDate() { return consultationDate; }
    public void setConsultationDate(LocalDateTime consultationDate) { this.consultationDate = consultationDate; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
}
