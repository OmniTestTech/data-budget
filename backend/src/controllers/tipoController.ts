import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createTipo = async (req: Request, res: Response) => {
  const { nome } = req.body;
  const tipo = await prisma.tipo.create({ data: { nome } });
  res.status(201).json(tipo);
};

export const getAllTipos = async (_req: Request, res: Response) => {
  const tipos = await prisma.tipo.findMany();
  res.json(tipos);
};
