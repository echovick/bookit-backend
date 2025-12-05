import { RoomType, RoomStatus } from '../../common/enums/room.enum';

export type AvailabilityStatus = 'available' | 'booked';

export interface RoomWithAvailability {
  id: string;
  roomNumber: string;
  roomType: RoomType;
  floor: number;
  pricePerNight: number;
  status: RoomStatus;
  amenities: string[];
  featuredImage?: string;
  images: string[];
  createdAt: Date;
  updatedAt: Date;
  availabilityStatus: AvailabilityStatus;
}
