import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

router.get('/', async (_req, res) => {
  const anoAtual = new Date().getFullYear();
  const result = await prisma.lancamento.groupBy({
    by: ['mes'],
    where: { ano: anoAtual },
    _sum: { valorPrevisto: true, valorRealizado: true },
    orderBy: { mes: 'asc' },
  });
  const data = result.map(item => ({
    mes: item.mes.toString(),
    realizado: Number(item._sum.valorRealizado || 0),
    previsto: Number(item._sum.valorPrevisto || 0),
  }));
  res.json(data);
});

export default router;
