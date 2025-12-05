import { connect, connection } from 'mongoose';
import * as dotenv from 'dotenv';
import { User, UserRole } from '../users/schemas/user.schema';
import { Room } from '../rooms/schemas/room.schema';
import { Booking, BookingStatus } from '../bookings/schemas/booking.schema';
import { ServiceRequest, ServiceCategory, ServiceStatus, ServicePriority } from '../services/schemas/service-request.schema';
import { AIEvent, AIEventType, Severity } from '../ai/schemas/ai-event.schema';
import { GuestPreference } from '../users/schemas/guest-preference.schema';
import { RoomType, RoomStatus } from '../common/enums/room.enum';

dotenv.config();

const users = [
  {
    email: 'john.doe@gmail.com',
    passwordHash: '$2b$10$abcdefghijklmnopqrstuvwxyz123456',
    role: UserRole.GUEST,
    firstName: 'John',
    lastName: 'Doe',
    phone: '+1234567890',
  },
  {
    email: 'jane.smith@gmail.com',
    passwordHash: '$2b$10$abcdefghijklmnopqrstuvwxyz123456',
    role: UserRole.GUEST,
    firstName: 'Jane',
    lastName: 'Smith',
    phone: '+1234567891',
  },
  {
    email: 'mike.wilson@gmail.com',
    passwordHash: '$2b$10$abcdefghijklmnopqrstuvwxyz123456',
    role: UserRole.GUEST,
    firstName: 'Mike',
    lastName: 'Wilson',
    phone: '+1234567892',
  },
  {
    email: 'staff@staysync.com',
    passwordHash: '$2b$10$abcdefghijklmnopqrstuvwxyz123456',
    role: UserRole.STAFF,
    firstName: 'Sarah',
    lastName: 'Staff',
    phone: '+1234567893',
  },
  {
    email: 'manager@staysync.com',
    passwordHash: '$2b$10$abcdefghijklmnopqrstuvwxyz123456',
    role: UserRole.MANAGER,
    firstName: 'Manager',
    lastName: 'Admin',
    phone: '+1234567894',
  },
];

const rooms = [
  {
    roomNumber: '101',
    roomType: RoomType.STANDARD,
    floor: 1,
    pricePerNight: 150,
    status: RoomStatus.AVAILABLE,
    amenities: ['WiFi', 'TV', 'Air Conditioning', 'Mini Fridge'],
    featuredImage: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
    images: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
    ],
  },
  {
    roomNumber: '102',
    roomType: RoomType.STANDARD,
    floor: 1,
    pricePerNight: 150,
    status: RoomStatus.AVAILABLE,
    amenities: ['WiFi', 'TV', 'Air Conditioning', 'Mini Fridge'],
    featuredImage: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
    images: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
    ],
  },
  {
    roomNumber: '201',
    roomType: RoomType.DELUXE,
    floor: 2,
    pricePerNight: 250,
    status: RoomStatus.AVAILABLE,
    amenities: ['WiFi', 'TV', 'Air Conditioning', 'Mini Bar', 'Coffee Maker', 'Safe'],
    featuredImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
    ],
  },
  {
    roomNumber: '202',
    roomType: RoomType.DELUXE,
    floor: 2,
    pricePerNight: 250,
    status: RoomStatus.OCCUPIED,
    amenities: ['WiFi', 'TV', 'Air Conditioning', 'Mini Bar', 'Coffee Maker', 'Safe'],
    featuredImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
    ],
  },
  {
    roomNumber: '301',
    roomType: RoomType.LUXURY,
    floor: 3,
    pricePerNight: 400,
    status: RoomStatus.AVAILABLE,
    amenities: ['WiFi', 'Smart TV', 'Air Conditioning', 'Mini Bar', 'Espresso Machine', 'Safe', 'Balcony', 'Ocean View'],
    featuredImage: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800',
    images: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800',
    ],
  },
  {
    roomNumber: 'SUITE-401',
    roomType: RoomType.SUITE,
    floor: 4,
    pricePerNight: 600,
    status: RoomStatus.AVAILABLE,
    amenities: ['WiFi', 'Smart TV', 'Air Conditioning', 'Full Bar', 'Kitchen', 'Safe', 'Balcony', 'Ocean View', 'Jacuzzi'],
    featuredImage: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800',
    ],
  },
  {
    roomNumber: 'PENT-501',
    roomType: RoomType.PENTHOUSE,
    floor: 5,
    pricePerNight: 1200,
    status: RoomStatus.AVAILABLE,
    amenities: ['WiFi', 'Smart TV', 'Air Conditioning', 'Full Bar', 'Kitchen', 'Safe', 'Terrace', 'Panoramic View', 'Private Pool', 'Butler Service'],
    featuredImage: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
    images: [
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
      'https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=800',
    ],
  },
];

async function seed() {
  try {
    console.log('🌱 Starting database seed...');

    await connect(process.env.DATABASE_URL!);
    console.log('✅ Connected to MongoDB');

    if (!connection.db) {
      throw new Error('Database connection not established');
    }

    const db = connection.db;

    // Clear existing data
    console.log('🧹 Clearing existing data...');
    await Promise.all([
      db.collection('users').deleteMany({}),
      db.collection('rooms').deleteMany({}),
      db.collection('bookings').deleteMany({}),
      db.collection('service_requests').deleteMany({}),
      db.collection('ai_events').deleteMany({}),
      db.collection('guest_preferences').deleteMany({}),
    ]);

    // Seed users
    console.log('👥 Seeding users...');
    const createdUsers = await db.collection('users').insertMany(users);
    const userIds = Object.values(createdUsers.insertedIds);
    console.log(`✅ Created ${userIds.length} users`);

    // Seed rooms
    console.log('🏨 Seeding rooms...');
    const createdRooms = await db.collection('rooms').insertMany(rooms);
    const roomIds = Object.values(createdRooms.insertedIds);
    console.log(`✅ Created ${roomIds.length} rooms`);

    // Seed bookings
    console.log('📅 Seeding bookings...');
    const now = new Date();
    const bookings = [
      {
        bookingRef: 'STY-' + Math.random().toString(36).substring(2, 8).toUpperCase(),
        guestId: userIds[0],
        roomId: roomIds[3], // Room 202
        checkInDate: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        checkOutDate: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
        status: BookingStatus.CHECKED_IN,
        totalAmount: 1000,
        fraudScore: 15,
        accessPin: '123456',
        specialRequests: 'Early check-in requested',
      },
      {
        bookingRef: 'STY-' + Math.random().toString(36).substring(2, 8).toUpperCase(),
        guestId: userIds[1],
        roomId: roomIds[0], // Room 101
        checkInDate: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        checkOutDate: new Date(now.getTime() + 8 * 24 * 60 * 60 * 1000), // 8 days from now
        status: BookingStatus.CONFIRMED,
        totalAmount: 450,
        fraudScore: 8,
        accessPin: '789012',
        specialRequests: null,
      },
      {
        bookingRef: 'STY-' + Math.random().toString(36).substring(2, 8).toUpperCase(),
        guestId: userIds[2],
        roomId: roomIds[4], // Room 301 - Luxury
        checkInDate: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
        checkOutDate: new Date(now.getTime() + 15 * 24 * 60 * 60 * 1000), // 15 days from now
        status: BookingStatus.PENDING,
        totalAmount: 2000,
        fraudScore: 45,
        accessPin: null,
        specialRequests: 'Honeymoon package',
      },
    ];
    const createdBookings = await db.collection('bookings').insertMany(bookings);
    const bookingIds = Object.values(createdBookings.insertedIds);
    console.log(`✅ Created ${bookingIds.length} bookings`);

    // Seed service requests
    console.log('🛎️ Seeding service requests...');
    const serviceRequests = [
      {
        bookingId: bookingIds[0],
        category: ServiceCategory.ROOM_SERVICE,
        description: 'Continental breakfast for 2',
        status: ServiceStatus.COMPLETED,
        priority: ServicePriority.NORMAL,
        assignedToId: userIds[3],
        estimatedCompletion: new Date(now.getTime() - 1 * 60 * 60 * 1000),
        completedAt: new Date(now.getTime() - 30 * 60 * 1000),
      },
      {
        bookingId: bookingIds[0],
        category: ServiceCategory.HOUSEKEEPING,
        description: 'Extra towels needed',
        status: ServiceStatus.IN_PROGRESS,
        priority: ServicePriority.NORMAL,
        assignedToId: userIds[3],
        estimatedCompletion: new Date(now.getTime() + 30 * 60 * 1000),
        completedAt: null,
      },
    ];
    await db.collection('service_requests').insertMany(serviceRequests);
    console.log(`✅ Created ${serviceRequests.length} service requests`);

    // Seed AI events
    console.log('🤖 Seeding AI events...');
    const aiEvents = [
      {
        eventType: AIEventType.FRAUD_DETECTION,
        relatedEntity: 'booking',
        entityId: bookingIds[2].toString(),
        severity: Severity.WARNING,
        reasoning: 'This booking shows moderate risk due to a geographic mismatch between the browsing location and payment card origin. The booking was made from Nigeria while the payment card is registered in the UK.',
        factors: {
          velocity: { score: 15, detail: 'Normal booking velocity' },
          geo_mismatch: { score: 30, detail: 'IP: Nigeria, Card: UK' },
          email_domain: { score: 0, detail: 'Reputable email provider' },
        },
        actionTaken: 'Flagged for manual review',
        reviewedById: null,
      },
      {
        eventType: AIEventType.RECOMMENDATION,
        relatedEntity: 'guest',
        entityId: userIds[0].toString(),
        severity: Severity.INFO,
        reasoning: 'Based on previous breakfast orders and current weather conditions, suggest room service breakfast special.',
        factors: {
          order_history: ['Continental breakfast', 'Coffee'],
          time_of_day: 'Morning',
        },
        actionTaken: 'Notification sent to guest',
        reviewedById: null,
      },
    ];
    await db.collection('ai_events').insertMany(aiEvents);
    console.log(`✅ Created ${aiEvents.length} AI events`);

    // Seed guest preferences
    console.log('⭐ Seeding guest preferences...');
    const guestPreferences = [
      {
        guestId: userIds[0],
        roomPreferences: {
          floor: 'high',
          view: 'ocean',
          bedType: 'king',
        },
        dietaryRestrictions: {
          vegetarian: false,
          glutenFree: false,
          allergies: [],
        },
        serviceHistory: {
          favoriteItems: ['Continental breakfast', 'Coffee'],
          preferredServiceTimes: ['7:00-9:00'],
        },
      },
    ];
    await db.collection('guest_preferences').insertMany(guestPreferences);
    console.log(`✅ Created ${guestPreferences.length} guest preferences`);

    console.log('🎉 Database seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`   Users: ${userIds.length}`);
    console.log(`   Rooms: ${roomIds.length}`);
    console.log(`   Bookings: ${bookingIds.length}`);
    console.log(`   Service Requests: ${serviceRequests.length}`);
    console.log(`   AI Events: ${aiEvents.length}`);
    console.log(`   Guest Preferences: ${guestPreferences.length}`);

    await connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seed();
