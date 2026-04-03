import express from "express";
import { animalRouter } from "./routes/animal-routes.js";
import { animalCategories } from "./services/animal-service.js";

export const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/", (_req, res) => {
  res.json({
    name: "backend-vida-no-campo",
    endpoints: {
      health: "/health",
      animals: "/animals",
    },
    categories: animalCategories,
  });
});

app.use("/animals", animalRouter);

app.use((error, _req, res, _next) => {
  const message = error instanceof Error ? error.message : "Erro interno do servidor.";
  const statusCode =
    message.includes("obrigatório") ||
    message.includes("deve ser") ||
    message.includes("precisa ser")
      ? 400
      : 500;

  res.status(statusCode).json({ message });
});
