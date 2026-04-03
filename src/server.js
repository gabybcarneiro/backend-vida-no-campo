import { app } from "./app.js";
import { pool } from "./config/database.js";
import { env } from "./config/env.js";

async function startServer() {
  try {
    await pool.query("SELECT 1");

    app.listen(env.port, () => {
      console.log(`Servidor backend-vida-no-campo rodando na porta ${env.port}.`);
    });
  } catch (error) {
    console.error("Falha ao iniciar a aplicação.", error);
    process.exit(1);
  }
}

startServer();
