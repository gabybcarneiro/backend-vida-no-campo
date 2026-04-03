import {
  createAnimal,
  findAnimalById,
  listAnimals,
  removeAnimal,
  updateAnimal,
} from "../repositories/animal-repository.js";
import { validateAnimalPayload, validateCategoryFilter } from "../services/animal-service.js";

function parseId(id) {
  const parsedId = Number(id);

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    throw new Error("O parâmetro de ID precisa ser um inteiro positivo.");
  }

  return parsedId;
}

export async function getAnimals(req, res, next) {
  try {
    const category = validateCategoryFilter(req.query.category);
    const animals = await listAnimals(category);
    res.json(animals);
  } catch (error) {
    next(error);
  }
}

export async function getAnimalById(req, res, next) {
  try {
    const animal = await findAnimalById(parseId(req.params.id));

    if (!animal) {
      return res.status(404).json({ message: "Animal não encontrado." });
    }

    return res.json(animal);
  } catch (error) {
    return next(error);
  }
}

export async function postAnimal(req, res, next) {
  try {
    const payload = validateAnimalPayload(req.body);
    const animal = await createAnimal(payload);
    res.status(201).json(animal);
  } catch (error) {
    next(error);
  }
}

export async function putAnimal(req, res, next) {
  try {
    const id = parseId(req.params.id);
    const payload = validateAnimalPayload(req.body);
    const animal = await updateAnimal(id, payload);

    if (!animal) {
      return res.status(404).json({ message: "Animal não encontrado." });
    }

    return res.json(animal);
  } catch (error) {
    return next(error);
  }
}

export async function deleteAnimal(req, res, next) {
  try {
    const removed = await removeAnimal(parseId(req.params.id));

    if (!removed) {
      return res.status(404).json({ message: "Animal não encontrado." });
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}
