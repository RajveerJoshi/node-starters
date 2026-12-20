import { createHealthResponse } from '@microservices/shared';

export class HealthService {
  getHealth() {
    return createHealthResponse('auth-service');
  }
}

export const healthService = new HealthService();
