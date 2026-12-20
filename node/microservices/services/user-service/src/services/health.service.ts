import { createHealthResponse } from '@microservices/shared';

export class HealthService {
  getHealth() {
    return createHealthResponse('user-service');
  }
}

export const healthService = new HealthService();
