import { Router } from "express";
import {
  deleteAnimal,
  getAnimalById,
  getAnimals,
  postAnimal,
  putAnimal,
} from "../controllers/animal-controller.js";

export const animalRouter = Router();

animalRouter.get("/", getAnimals);
animalRouter.get("/:id", getAnimalById);
animalRouter.post("/", postAnimal);
animalRouter.put("/:id", putAnimal);
animalRouter.delete("/:id", deleteAnimal);
