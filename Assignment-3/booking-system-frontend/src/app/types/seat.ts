// /types/seat.ts
export type SeatStatus = 'Available' | 'Booked';

export interface Seat {
  seatId: number;
  seatNumber: string;
  seatType: string;
  price: number;
  status: SeatStatus;
  scheduleId: number;
  date: string;
}

export interface BookingRequest {
  scheduleId: number;
  passengerId: number;
  totalAmount: number;
  seatIds: number[];
}

export interface BookingResponse {
  bookingGroupId: number;
  bookedSeatIds: number[];
  message: string;
  error?: string;
}
