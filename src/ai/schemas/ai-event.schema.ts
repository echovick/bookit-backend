import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export enum AIEventType {
  FRAUD_DETECTION = 'FRAUD_DETECTION',
  ANOMALY_ALERT = 'ANOMALY_ALERT',
  RECOMMENDATION = 'RECOMMENDATION',
  PREDICTION = 'PREDICTION',
}

export enum Severity {
  INFO = 'INFO',
  WARNING = 'WARNING',
  CRITICAL = 'CRITICAL',
}

@Schema({ timestamps: true, collection: 'ai_events' })
export class AIEvent extends Document {
  @Prop({ type: String, enum: AIEventType, required: true })
  eventType: AIEventType;

  @Prop({ required: true })
  relatedEntity: string;

  @Prop({ required: true })
  entityId: string;

  @Prop({ type: String, enum: Severity, default: Severity.INFO })
  severity: Severity;

  @Prop({ required: true })
  reasoning: string;

  @Prop({ type: Object })
  factors?: Record<string, any>;

  @Prop()
  actionTaken?: string;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  reviewedById?: Types.ObjectId;
}

export const AIEventSchema = SchemaFactory.createForClass(AIEvent);
