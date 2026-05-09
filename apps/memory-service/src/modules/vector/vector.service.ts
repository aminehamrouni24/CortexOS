import { Injectable, Logger } from '@nestjs/common';
import { QdrantClient } from '@qdrant/js-client-rest';
import { OpenAI } from 'openai';

@Injectable()
export class VectorService {
  private logger = new Logger('VectorService');
  private qdrant: QdrantClient;
  private openai: OpenAI;

  constructor() {
    this.qdrant = new QdrantClient({
      url: process.env.QDRANT_URL || 'http://localhost:6333',
      apiKey: process.env.QDRANT_API_KEY,
    });

    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  async createCollection(name: string, vectorSize: number = 1536) {
    try {
      await this.qdrant.recreateCollection(name, {
        vectors: {
          size: vectorSize,
          distance: 'Cosine',
        },
      });

      this.logger.log(`Collection ${name} created`);
    } catch (error) {
      this.logger.error(`Error creating collection ${name}:`, error);
      throw error;
    }
  }

  async addDocument(
    collectionName: string,
    documentId: string,
    content: string,
    metadata?: Record<string, unknown>
  ) {
    try {
      // Generate embedding
      const embedding = await this.generateEmbedding(content);

      // Store in Qdrant
      await this.qdrant.upsert(collectionName, {
        points: [
          {
            id: this.generateId(),
            vector: embedding,
            payload: {
              documentId,
              content,
              metadata: metadata || {},
              createdAt: new Date().toISOString(),
            },
          },
        ],
      });

      this.logger.log(`Document ${documentId} added to collection ${collectionName}`);
    } catch (error) {
      this.logger.error(`Error adding document to collection ${collectionName}:`, error);
      throw error;
    }
  }

  async search(collectionName: string, query: string, limit: number = 5): Promise<any[]> {
    try {
      const queryEmbedding = await this.generateEmbedding(query);

      const results = await this.qdrant.search(collectionName, {
        vector: queryEmbedding,
        limit,
        with_payload: true,
      });

      return results;
    } catch (error) {
      this.logger.error(`Error searching collection ${collectionName}:`, error);
      throw error;
    }
  }

  private async generateEmbedding(text: string): Promise<number[]> {
    const response = await this.openai.embeddings.create({
      model: 'text-embedding-3-small',
      input: text,
    });

    return response.data[0].embedding;
  }

  private generateId(): number {
    return Math.floor(Math.random() * Number.MAX_SAFE_INTEGER);
  }
}
