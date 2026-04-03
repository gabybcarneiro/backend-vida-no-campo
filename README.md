# backend-vida-no-campo

API REST em Node.js com PostgreSQL para cadastrar, consultar, atualizar e remover animais por categoria.

## Categorias suportadas

- gado
- galinhas
- ovelhas
- peixes

## Requisitos

- Node.js 20+
- PostgreSQL 14+

## Instalação

```bash
npm install
cp .env.example .env
```

Edite o arquivo `.env` com a `DATABASE_URL` do seu PostgreSQL.

## Banco de dados

Crie o banco e execute o script:

```bash
psql -d backend_vida_no_campo -f sql/init.sql
```

## Execução

```bash
npm run dev
```

## Endpoints

- `GET /health`
- `GET /animals`
- `GET /animals?category=gado`
- `GET /animals/:id`
- `POST /animals`
- `PUT /animals/:id`
- `DELETE /animals/:id`

## Exemplo de payload

```json
{
  "name": "Lote leiteiro",
  "category": "gado",
  "quantity": 18,
  "ageMonths": 30,
  "weightKg": 420.5,
  "description": "Animais separados para ordenha"
}
```
