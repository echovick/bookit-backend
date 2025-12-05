import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export enum ServiceCategory {
  ROOM_SERVICE = 'ROOM_SERVICE',
  HOUSEKEEPING = 'HOUSEKEEPING',
  MAINTENANCE = 'MAINTENANCE',
  CONCIERGE = 'CONCIERGE',
}

export enum ServiceStatus {
  PENDING = 'PENDING',
  ASSIGNED = 'ASSIGNED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum ServicePriority {
  LOW = 'LOW',
  NORMAL = 'NORMAL',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

@Schema({ timestamps: true, collection: 'service_requests' })
export class ServiceRequest extends Document {
  @Prop({ type: Types.ObjectId, ref: 'Booking', required: true })
  bookingId: Types.ObjectId;

  @Prop({ type: String, enum: ServiceCategory, required: true })
  category: ServiceCategory;

  @Prop({ required: true })
  description: string;

  @Prop({ type: String, enum: ServiceStatus, default: ServiceStatus.PENDING })
  status: ServiceStatus;

  @Prop({ type: String, enum: ServicePriority, default: ServicePriority.NORMAL })
  priority: ServicePriority;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  assignedToId?: Types.ObjectId;

  @Prop()
  estimatedCompletion?: Date;

  @Prop()
  completedAt?: Date;
}

export const ServiceRequestSchema = SchemaFactory.createForClass(ServiceRequest);
