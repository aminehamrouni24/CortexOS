import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('WorkflowEngine');

  const port = process.env.WORKFLOW_ENGINE_PORT || 3003;
  await app.listen(port);

  logger.log(`⚙️  Workflow Engine running on http://localhost:${port}`);
}

bootstrap();
