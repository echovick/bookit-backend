import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
import { SearchRoomsDto } from './dto/search-rooms.dto';
import { RoomWithAvailability } from './interfaces/room-availability.interface';
import { Room } from './schemas/room.schema';
import { Booking, BookingStatus } from '../bookings/schemas/booking.schema';

@Injectable()
export class RoomsService {
  constructor(
    @InjectModel(Room.name) private roomModel: Model<Room>,
    @InjectModel(Booking.name) private bookingModel: Model<Booking>,
  ) {}

  async searchRooms(searchDto: SearchRoomsDto): Promise<RoomWithAvailability[]> {
    const { checkInDate, checkOutDate, roomType } = searchDto;

    const query = roomType ? { roomType } : {};
    const rooms = await this.roomModel.find(query).sort({ roomNumber: 1 }).exec();

    const roomsWithAvailability = await Promise.all(
      rooms.map(async (room) => {
        const conflictingBooking = await this.bookingModel.findOne({
          roomId: room._id,
          status: { $in: [BookingStatus.PENDING, BookingStatus.CONFIRMED, BookingStatus.CHECKED_IN] },
          checkInDate: { $lt: new Date(checkOutDate) },
          checkOutDate: { $gt: new Date(checkInDate) },
        });

        return {
          id: room._id.toString(),
          roomNumber: room.roomNumber,
          roomType: room.roomType,
          floor: room.floor,
          pricePerNight: room.pricePerNight,
          status: room.status,
          amenities: room.amenities || [],
          featuredImage: room.featuredImage,
          images: room.images || [],
          createdAt: room.createdAt || new Date(),
          updatedAt: room.updatedAt || new Date(),
          availabilityStatus: conflictingBooking ? ('booked' as const) : ('available' as const),
        };
      }),
    );

    return roomsWithAvailability;
  }

  create(createRoomDto: CreateRoomDto) {
    return 'This action adds a new room';
  }

  findAll() {
    return `This action returns all rooms`;
  }

  findOne(id: number) {
    return `This action returns a #${id} room`;
  }

  update(id: number, updateRoomDto: UpdateRoomDto) {
    return `This action updates a #${id} room`;
  }

  remove(id: number) {
    return `This action removes a #${id} room`;
  }
}
