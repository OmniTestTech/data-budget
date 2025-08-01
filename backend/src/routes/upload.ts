import express from 'express';
import { upload } from '../middleware/upload';
import { PrismaClient } from '@prisma/client';
import * as XLSX from 'xlsx';

const router = express.Router();
const prisma = new PrismaClient();

router.post('/', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).send('Arquivo não enviado');
  const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows: any[] = XLSX.utils.sheet_to_json(sheet);
  const required = ['codigo','mes','ano','valor_realizado'];
  if (!required.every(col => col in rows[0])) return res.status(400).send('Colunas inválidas');
  for (const row of rows) {
    const { codigo, mes, ano, valor_realizado } = row;
    const linha = await prisma.linhaOrçamentaria.findUnique({ where: { codigo } });
    if (!linha) continue;
    await prisma.lancamento.upsert({
      where: { linhaId_ano_mes: { linhaId: linha.id, ano: Number(ano), mes: Number(mes) } },
      update: { valorRealizado: Number(valor_realizado) },
      create: { linhaId: linha.id, ano: Number(ano), mes: Number(mes), valorRealizado: Number(valor_realizado) }
    });
  }
  res.send('Upload processado com sucesso');
});

export default router;
