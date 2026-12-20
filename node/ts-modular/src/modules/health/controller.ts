import { Request, Response } from 'express';
import { healthService } from './service';
import { healthQuerySchema } from './validation';

export const healthController = (req: Request, res: Response): void => {
  const query = healthQuerySchema.parse(req.query);
  const health = healthService.getHealth();
  res.json(query.verbose ? { ...health, version: '1.0.0' } : health);
};
