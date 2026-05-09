import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { VectorService } from './vector.service';

@Controller('vectors')
export class VectorController {
  constructor(private vectorService: VectorService) {}

  @Post('collections')
  async createCollection(@Body() { name, vectorSize }: { name: string; vectorSize?: number }) {
    await this.vectorService.createCollection(name, vectorSize);
    return { message: `Collection ${name} created` };
  }

  @Post('documents')
  async addDocument(
    @Body()
    {
      collectionName,
      documentId,
      content,
      metadata,
    }: {
      collectionName: string;
      documentId: string;
      content: string;
      metadata?: Record<string, unknown>;
    }
  ) {
    await this.vectorService.addDocument(collectionName, documentId, content, metadata);
    return { message: 'Document added' };
  }

  @Get('search/:collection')
  async search(
    @Param('collection') collection: string,
    @Body() { query, limit }: { query: string; limit?: number }
  ) {
    const results = await this.vectorService.search(collection, query, limit);
    return { results };
  }
}
