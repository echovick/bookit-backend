import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AiService } from './ai.service';
import { AiController } from './ai.controller';
import { AIEvent, AIEventSchema } from './schemas/ai-event.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: AIEvent.name, schema: AIEventSchema },
    ]),
  ],
  controllers: [AiController],
  providers: [AiService],
  exports: [MongooseModule],
})
export class AiModule {}
