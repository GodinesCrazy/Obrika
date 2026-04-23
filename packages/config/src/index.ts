// Shared configuration for Obrika

export interface AppConfig {
  nodeEnv: "development" | "production" | "test";
  appName: string;
  appUrl: string;
  apiUrl: string;
  databaseUrl: string;
  redisUrl: string;
}

export function getConfig(): AppConfig {
  return {
    nodeEnv: (process.env.NODE_ENV as AppConfig["nodeEnv"]) ?? "development",
    appName: process.env.APP_NAME ?? "Obrika",
    appUrl: process.env.APP_URL ?? "http://localhost:3000",
    apiUrl: process.env.API_URL ?? "http://localhost:4000",
    databaseUrl:
      process.env.DATABASE_URL ??
      "postgresql://postgres:postgres@localhost:5432/obrika",
    redisUrl: process.env.REDIS_URL ?? "redis://localhost:6379",
  };
}
