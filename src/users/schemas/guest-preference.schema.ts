import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true, collection: 'guest_preferences' })
export class GuestPreference extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true, unique: true })
  guestId: Types.ObjectId;

  @Prop({ type: Object })
  roomPreferences?: Record<string, any>;

  @Prop({ type: Object })
  dietaryRestrictions?: Record<string, any>;

  @Prop({ type: Object })
  serviceHistory?: Record<string, any>;
}

export const GuestPreferenceSchema = SchemaFactory.createForClass(GuestPreference);
