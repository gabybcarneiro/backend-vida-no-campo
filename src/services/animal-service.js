const ALLOWED_CATEGORIES = ["gado", "galinhas", "ovelhas", "peixes"];

function normalizeNumber(value, fieldName) {
  if (value === undefined || value === null || value === "") {
    return null;
  }

  const parsed = Number(value);

  if (Number.isNaN(parsed)) {
    throw new Error(`O campo "${fieldName}" precisa ser numérico.`);
  }

  return parsed;
}

export function validateAnimalPayload(payload, { partial = false } = {}) {
  const data = {};

  if (!partial || payload.name !== undefined) {
    if (!payload.name || typeof payload.name !== "string" || !payload.name.trim()) {
      throw new Error('O campo "name" é obrigatório.');
    }

    data.name = payload.name.trim();
  }

  if (!partial || payload.category !== undefined) {
    if (!ALLOWED_CATEGORIES.includes(payload.category)) {
      throw new Error(
        `O campo "category" deve ser uma destas opções: ${ALLOWED_CATEGORIES.join(", ")}.`,
      );
    }

    data.category = payload.category;
  }

  if (!partial || payload.quantity !== undefined) {
    const quantity = normalizeNumber(payload.quantity, "quantity");

    if (!Number.isInteger(quantity) || quantity < 0) {
      throw new Error('O campo "quantity" deve ser um inteiro maior ou igual a zero.');
    }

    data.quantity = quantity;
  }

  if (payload.ageMonths !== undefined || (!partial && payload.ageMonths !== undefined)) {
    const ageMonths = normalizeNumber(payload.ageMonths, "ageMonths");

    if (ageMonths !== null && (!Number.isInteger(ageMonths) || ageMonths < 0)) {
      throw new Error('O campo "ageMonths" deve ser um inteiro maior ou igual a zero.');
    }

    data.ageMonths = ageMonths;
  }

  if (payload.weightKg !== undefined || (!partial && payload.weightKg !== undefined)) {
    const weightKg = normalizeNumber(payload.weightKg, "weightKg");

    if (weightKg !== null && weightKg < 0) {
      throw new Error('O campo "weightKg" deve ser maior ou igual a zero.');
    }

    data.weightKg = weightKg;
  }

  if (payload.description !== undefined || (!partial && payload.description !== undefined)) {
    if (payload.description !== null && typeof payload.description !== "string") {
      throw new Error('O campo "description" deve ser texto.');
    }

    data.description = payload.description?.trim() || null;
  }

  return data;
}

export function validateCategoryFilter(category) {
  if (category === undefined) {
    return undefined;
  }

  if (!ALLOWED_CATEGORIES.includes(category)) {
    throw new Error(
      `O filtro "category" deve ser uma destas opções: ${ALLOWED_CATEGORIES.join(", ")}.`,
    );
  }

  return category;
}

export const animalCategories = ALLOWED_CATEGORIES;
