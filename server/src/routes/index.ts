import { Router } from 'express';
import { authRouter } from './auth.routes';

const router = Router();

// Подключаем роуты
router.use('/auth', authRouter);

// Health check
router.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

export { router as apiRouter };
