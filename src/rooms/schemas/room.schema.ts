import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { RoomType, RoomStatus } from '../../common/enums/room.enum';

@Schema({ timestamps: true, collection: 'rooms' })
export class Room extends Document {
  @Prop({ required: true, unique: true })
  roomNumber: string;

  @Prop({ type: String, enum: RoomType, required: true })
  roomType: RoomType;

  @Prop({ required: true })
  floor: number;

  @Prop({ required: true })
  pricePerNight: number;

  @Prop({ type: String, enum: RoomStatus, default: RoomStatus.AVAILABLE })
  status: RoomStatus;

  @Prop({ type: [String] })
  amenities?: string[];

  @Prop()
  featuredImage?: string;

  @Prop({ type: [String] })
  images?: string[];

  createdAt?: Date;
  updatedAt?: Date;
}

export const RoomSchema = SchemaFactory.createForClass(Room);
