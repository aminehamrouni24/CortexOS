import { Injectable, Logger } from '@nestjs/common';
import { OpenAI } from 'openai';

export interface Agent {
  id: string;
  name: string;
  role: string;
  systemPrompt: string;
  tools?: Record<string, unknown>;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

@Injectable()
export class AIService {
  private logger = new Logger('AIService');
  private openai: OpenAI;

  private agents: Map<string, Agent> = new Map();

  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    this.initializeAgents();
  }

  private initializeAgents() {
    const agentConfigs: Agent[] = [
      {
        id: 'cto',
        name: 'AI CTO',
        role: 'Chief Technology Officer',
        systemPrompt:
          'You are an expert CTO providing technology strategy and architectural guidance.',
        tools: {},
      },
      {
        id: 'hr',
        name: 'AI HR',
        role: 'Human Resources Manager',
        systemPrompt:
          'You are an expert HR professional helping with recruitment, culture, and people management.',
        tools: {},
      },
      {
        id: 'sales',
        name: 'AI Sales',
        role: 'Sales Executive',
        systemPrompt:
          'You are a sales expert helping with lead generation, negotiations, and customer success.',
        tools: {},
      },
      {
        id: 'support',
        name: 'AI Support',
        role: 'Customer Support Specialist',
        systemPrompt:
          'You are a customer support specialist providing excellent service and resolving issues.',
        tools: {},
      },
    ];

    agentConfigs.forEach((agent) => {
      this.agents.set(agent.id, agent);
    });
  }

  async chat(
    agentId: string,
    messages: Message[],
    context?: Record<string, unknown>
  ): Promise<string> {
    const agent = this.agents.get(agentId);

    if (!agent) {
      throw new Error(`Agent ${agentId} not found`);
    }

    try {
      const response = await this.openai.chat.completions.create({
        model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: `${agent.systemPrompt}\n\nContext: ${JSON.stringify(context || {})}`,
          },
          ...messages.map((m) => ({ role: m.role as any, content: m.content })),
        ],
        temperature: 0.7,
        max_tokens: 2048,
      });

      const content = response.choices[0]?.message?.content;

      if (!content) {
        throw new Error('No response from AI model');
      }

      return content;
    } catch (error) {
      this.logger.error(`Error in chat with agent ${agentId}:`, error);
      throw error;
    }
  }

  async streamChat(agentId: string, messages: Message[], context?: Record<string, unknown>) {
    const agent = this.agents.get(agentId);

    if (!agent) {
      throw new Error(`Agent ${agentId} not found`);
    }

    return await this.openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
      stream: true,
      messages: [
        {
          role: 'system',
          content: `${agent.systemPrompt}\n\nContext: ${JSON.stringify(context || {})}`,
        },
        ...messages.map((m) => ({ role: m.role as any, content: m.content })),
      ],
      temperature: 0.7,
      max_tokens: 2048,
    });
  }

  getAgents(): Agent[] {
    return Array.from(this.agents.values());
  }

  getAgent(id: string): Agent | undefined {
    return this.agents.get(id);
  }
}
