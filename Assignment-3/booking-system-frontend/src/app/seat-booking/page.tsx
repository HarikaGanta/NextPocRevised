import SeatBookingClient from './SeatBookingClient';

export default function SeatBookingPage() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-2">🚌 Bus Seat Booking</h1>
      <SeatBookingClient />
    </div>
  );
}
