import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { AIService, Message } from './ai.service';

@Controller('ai')
export class AIController {
  constructor(private aiService: AIService) {}

  @Get('agents')
  getAgents() {
    return this.aiService.getAgents();
  }

  @Get('agents/:id')
  getAgent(@Param('id') id: string) {
    return this.aiService.getAgent(id);
  }

  @Post('chat')
  async chat(
    @Body()
    payload: {
      agentId: string;
      messages: Message[];
      context?: Record<string, unknown>;
    }
  ) {
    const response = await this.aiService.chat(payload.agentId, payload.messages, payload.context);

    return { response };
  }
}
