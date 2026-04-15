# API de Consulta de Antecedentes Criminais

Esta é uma API exemplo escrita em Java 21 com Spring Boot 3 para consulta de antecedentes criminais.

## Funcionalidades

- Consulta por CPF
- Consulta por Nome Completo

## Como Executar

Certifique-se de ter o Java 21 e o Maven instalados.

```bash
mvn clean install
mvn spring-boot:run
```

A API estará disponível em `http://localhost:8080`.

## Endpoints

### 1. Consultar por CPF
`GET /api/antecedentes/cpf/{cpf}`

### 2. Consultar por Nome
`GET /api/antecedentes/nome?nome={nome_completo}`

### 3. Health Check
`GET /api/antecedentes/health`

## Observação Importante sobre APIs Governamentais

No Brasil, o acesso programático (API) aos dados do **SINIC (Sistema Nacional de Informações Criminais)** da Polícia Federal é restrito e geralmente requer:

1. **Convênio com o Governo Federal:** Através do portal [ConectaGov](https://www.gov.br/conecta).
2. **Uso de Certificado Digital (e-CNPJ):** Para autenticação via mTLS ou OAuth2.
3. **Integração Técnica:** Utilizando os endpoints do Serpro ou da própria PF.

Esta API implementa a estrutura necessária e simula a lógica de resposta. Para uma integração real, você deve substituir a lógica no `AntecedentesService` por chamadas `RestTemplate` ou `WebClient` apontando para os gateways oficiais do governo.
