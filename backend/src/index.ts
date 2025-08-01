import express from "express";
import tipoRoutes from './routes/tipo';
import dashboardRoutes from './routes/dashboard';
import templateRoutes from './routes/template';
import uploadRoutes from './routes/upload';

const app = express();
app.use(express.json());

app.use('/tipo', tipoRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/template', templateRoutes);
app.use('/api/upload', uploadRoutes);

// Healthcheck
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
app.get("/health", async (req, res) => {
  try {
    await prisma.$connect();
    res.status(200).send("API saudável e conectada ao banco!");
  } catch {
    res.status(500).send("Falha na conexão com o banco.");
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
