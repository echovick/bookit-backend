import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ServicesService } from './services.service';
import { ServicesController } from './services.controller';
import { ServiceRequest, ServiceRequestSchema } from './schemas/service-request.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ServiceRequest.name, schema: ServiceRequestSchema },
    ]),
  ],
  controllers: [ServicesController],
  providers: [ServicesService],
  exports: [MongooseModule],
})
export class ServicesModule {}
