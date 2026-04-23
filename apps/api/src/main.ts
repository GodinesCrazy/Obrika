import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: process.env.APP_URL ?? "http://localhost:3000",
    credentials: true,
  });

  const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 4000;

  await app.listen(port);

  console.info(`🚀 API running on http://localhost:${port}`);
}

bootstrap().catch((error) => {
  console.error("Failed to start API:", error);
  process.exit(1);
});
