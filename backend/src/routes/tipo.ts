import express from 'express';
import { createTipo, getAllTipos } from '../controllers/tipoController';
import { tipoSchema } from '../schemas/tipoSchema';
import { validate } from '../middleware/validate';

const router = express.Router();
router.post('/', validate(tipoSchema), createTipo);
router.get('/', getAllTipos);
export default router;
