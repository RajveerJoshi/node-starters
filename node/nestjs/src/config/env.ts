import { envSchema } from './env.validation';

export const validate = (config: Record<string, unknown>) => {
  const env = {
    PORT: config.PORT,
    NODE_ENV: config.NODE_ENV,
  };
  return envSchema.parse(env);
};

export const validatedEnv = () => {
  const env = {
    PORT: process.env.PORT,
    NODE_ENV: process.env.NODE_ENV,
  };
  return envSchema.parse(env);
};
