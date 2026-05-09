import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { VectorModule } from './modules/vector/vector.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    VectorModule,
  ],
})
export class AppModule {}
