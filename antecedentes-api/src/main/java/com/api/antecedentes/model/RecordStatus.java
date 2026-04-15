package com.api.antecedentes.model;

public enum RecordStatus {
    NADA_CONSTA("Nada Consta"),
    CONSTA("Consta Antecedentes"),
    ERRO_CONSULTA("Erro na Consulta");

    private String description;

    RecordStatus(String description) {
        this.description = description;
    }

    public String getDescription() {
        return description;
    }
}
