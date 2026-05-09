import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('AI-Orchestrator');

  const port = process.env.AI_ORCHESTRATOR_PORT || 3002;
  await app.listen(port);

  logger.log(`🤖 AI Orchestrator running on http://localhost:${port}`);
}

bootstrap();
