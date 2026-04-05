export type Role = 'admin' | 'owner' | 'customer';

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show';

export type RestaurantStatus = 'active' | 'inactive' | 'suspended';

export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone?: string;
  role: Role;
  avatar?: string;
  isActive: boolean;
  isEmailVerified: boolean;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Restaurant {
  id: string;
  ownerId: string;
  name: string;
  slug: string;
  description?: string;
  cuisine: string[];
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    lat?: number;
    lng?: number;
  };
  phone: string;
  email?: string;
  website?: string;
  images: string[];
  coverImage?: string;
  openingHours: Record<string, { open: string; close: string; isClosed: boolean }>;
  priceRange: '$' | '$$' | '$$$' | '$$$$';
  capacity: number;
  averageRating: number;
  totalReviews: number;
  status: RestaurantStatus;
  features: string[];
  cancellationPolicy: number;
  tables?: Table[];
  createdAt: string;
  updatedAt: string;
}

export interface Table {
  id: string;
  restaurantId: string;
  tableNumber: string;
  capacity: number;
  minCapacity: number;
  status: 'available' | 'occupied' | 'reserved' | 'maintenance';
  location: 'indoor' | 'outdoor' | 'bar' | 'private' | 'rooftop';
  features: string[];
  isActive: boolean;
  notes?: string;
}

export interface TimeSlot {
  id: string;
  restaurantId: string;
  tableId: string;
  date: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
  isBlocked: boolean;
}

export interface Booking {
  _id: string;
  bookingReference: string;
  customerId: User | string;
  restaurantId: string;
  tableId: string;
  slotId: string;
  date: string;
  startTime: string;
  endTime: string;
  guestCount: number;
  status: BookingStatus;
  specialRequests?: string;
  cancellationReason?: string;
  cancelledAt?: string;
  confirmedAt?: string;
  completedAt?: string;
  guestInfo: {
    name: string;
    email: string;
    phone: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

export interface DashboardStats {
  totalUsers: number;
  totalRestaurants: number;
  totalBookings: number;
  recentBookings: number;
  newUsers: number;
  bookingsByStatus: Record<BookingStatus, number>;
}