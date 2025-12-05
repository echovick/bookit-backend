import { IsDateString, IsEnum, IsOptional, ValidateIf } from 'class-validator';
import { Type } from 'class-transformer';
import { RoomType } from '../../common/enums/room.enum';

export class SearchRoomsDto {
  @IsDateString()
  checkInDate: string;

  @IsDateString()
  @ValidateIf((o) => new Date(o.checkOutDate) > new Date(o.checkInDate), {
    message: 'checkOutDate must be after checkInDate',
  })
  checkOutDate: string;

  @IsEnum(RoomType)
  @IsOptional()
  roomType?: RoomType;
}
