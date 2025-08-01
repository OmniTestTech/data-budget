import express from 'express';
import { PrismaClient } from '@prisma/client';
import { Parser } from 'papaparse';

const router = express.Router();
const prisma = new PrismaClient();

router.get('/', async (_req, res) => {
  const linhas = await prisma.linhaOrçamentaria.findMany({ select: { codigo: true } });
  const data = linhas.map(l => ({ codigo: l.codigo, mes: '', ano: '', valor_realizado: '' }));
  const csv = Parser.unparse(data);
  res.header('Content-Type', 'text/csv');
  res.attachment('template.csv');
  res.send(csv);
});

export default router;
