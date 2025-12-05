import { IsString, IsNumber, IsEnum, IsOptional, IsArray, IsPositive, Min } from 'class-validator';
import { RoomType, RoomStatus } from '../../common/enums/room.enum';

export class CreateRoomDto {
  @IsString()
  roomNumber: string;

  @IsEnum(RoomType)
  roomType: RoomType;

  @IsNumber()
  @Min(0)
  floor: number;

  @IsNumber()
  @IsPositive()
  pricePerNight: number;

  @IsEnum(RoomStatus)
  @IsOptional()
  status?: RoomStatus;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  amenities?: string[];

  @IsString()
  @IsOptional()
  featuredImage?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  images?: string[];
}
