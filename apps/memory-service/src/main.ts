import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('MemoryService');

  const port = process.env.MEMORY_SERVICE_PORT || 3004;
  await app.listen(port);

  logger.log(`🧠 Memory Service running on http://localhost:${port}`);
}

bootstrap();
