import { z } from 'zod';

export const tipoSchema = z.object({
  body: z.object({
    nome: z.string().min(1, 'Nome é obrigatório'),
  }),
});
