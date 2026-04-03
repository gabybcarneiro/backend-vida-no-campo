# Backend Vida no Campo

Este é um backend em Node.js para gerenciamento de animais em uma fazenda, permitindo o cadastro por categorias (gado, galinhas, ovelhas e peixes).

## Tecnologias Utilizadas

- Node.js
- Express
- Sequelize (ORM)
- PostgreSQL
- Dotenv

## Requisitos

- Node.js instalado
- PostgreSQL rodando

## Configuração

1. Clone o repositório.
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Renomeie o arquivo `.env.example` para `.env` e preencha com as suas credenciais do banco de dados.

## Como rodar

```bash
npm start
```

## Endpoints

- `POST /animals`: Cadastra um novo animal.
  - Body: `{ "name": "Bessie", "category": "gado", "age": 5, "weight": 500 }`
- `GET /animals`: Lista todos os animais (pode filtrar por categoria via query param `?category=gado`).
- `GET /animals/:id`: Busca detalhes de um animal específico.
- `PUT /animals/:id`: Atualiza dados de um animal.
- `DELETE /animals/:id`: Remove um animal.
