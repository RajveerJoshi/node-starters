import { Router } from 'express';
import { createHealthResponse } from '@microservices/shared';

const router = Router();

router.get('/health', (_req, res) => {
  res.json(createHealthResponse('api-gateway'));
});

router.get('/api/auth/*', (_req, res) => {
  res.json({ message: 'Proxy to auth service' });
});

router.get('/api/users/*', (_req, res) => {
  res.json({ message: 'Proxy to user service' });
});

export default router;
