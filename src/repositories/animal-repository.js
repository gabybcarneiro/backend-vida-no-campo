import { pool } from "../config/database.js";

function mapAnimal(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    quantity: row.quantity,
    ageMonths: row.age_months,
    weightKg: row.weight_kg === null ? null : Number(row.weight_kg),
    description: row.description,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function listAnimals(category) {
  const values = [];
  let query = "SELECT * FROM animals";

  if (category) {
    values.push(category);
    query += " WHERE category = $1";
  }

  query += " ORDER BY id ASC";

  const result = await pool.query(query, values);
  return result.rows.map(mapAnimal);
}

export async function findAnimalById(id) {
  const result = await pool.query("SELECT * FROM animals WHERE id = $1", [id]);
  return result.rows[0] ? mapAnimal(result.rows[0]) : null;
}

export async function createAnimal(animal) {
  const result = await pool.query(
    `
      INSERT INTO animals (name, category, quantity, age_months, weight_kg, description)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `,
    [
      animal.name,
      animal.category,
      animal.quantity,
      animal.ageMonths ?? null,
      animal.weightKg ?? null,
      animal.description ?? null,
    ],
  );

  return mapAnimal(result.rows[0]);
}

export async function updateAnimal(id, animal) {
  const result = await pool.query(
    `
      UPDATE animals
      SET
        name = $2,
        category = $3,
        quantity = $4,
        age_months = $5,
        weight_kg = $6,
        description = $7,
        updated_at = NOW()
      WHERE id = $1
      RETURNING *
    `,
    [
      id,
      animal.name,
      animal.category,
      animal.quantity,
      animal.ageMonths ?? null,
      animal.weightKg ?? null,
      animal.description ?? null,
    ],
  );

  return result.rows[0] ? mapAnimal(result.rows[0]) : null;
}

export async function removeAnimal(id) {
  const result = await pool.query("DELETE FROM animals WHERE id = $1 RETURNING id", [id]);
  return Boolean(result.rows[0]);
}
