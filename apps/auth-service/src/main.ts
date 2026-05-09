import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('AuthService');

  const port = process.env.AUTH_SERVICE_PORT || 3001;
  await app.listen(port);

  logger.log(`🔐 Auth Service running on http://localhost:${port}`);
}

bootstrap();
