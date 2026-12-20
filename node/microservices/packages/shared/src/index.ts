export interface HealthResponse {
  status: string;
  timestamp: string;
  uptime: number;
  service: string;
}

export const createHealthResponse = (service: string): HealthResponse => ({
  status: 'ok',
  timestamp: new Date().toISOString(),
  uptime: process.uptime(),
  service,
});
