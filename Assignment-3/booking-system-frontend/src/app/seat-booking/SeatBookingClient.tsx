'use client';

import useSWR from 'swr';
import { useState } from 'react';
import { fetcher } from '@/app/lib/fetcher';
import SeatGrid from '@/components/seats/SeatGrid';

export default function SeatBookingClient() {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [totalPrice,setTotalPrice]=useState<number>(0);

  const { data: seats, mutate, isLoading } = useSWR(
    selectedDate ? `http://localhost:5077/BookingSystem/?selectedDate=${selectedDate}` : null,
    fetcher
  );

  async function handleBookSeats() {
    if (selectedSeats.length === 0) return alert('Please select at least one seat.');
    const res = await fetch('http://localhost:5077/BookingSystem', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        BookingDate: selectedDate,
        SeatIds: selectedSeats,
        TotalAmount: totalPrice
      }),
    });

    if (res.ok) {
      alert('Seats booked successfully!');
      mutate();
      setSelectedSeats([]);
    } else {
      alert('Booking failed. Try again.');
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="font-medium mr-2">Select Date:</label>
        <input
          type="date"
          className="border rounded px-3 py-1"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
      </div>

      {isLoading && <p>Loading seats...</p>}

      {seats && (
        <SeatGrid
          seats={seats}
          selectedSeats={selectedSeats}
          setSelectedSeats={setSelectedSeats}
          setTotalPrice={setTotalPrice}
        />
      )}
      {!seats && <h1>No seats available for the day</h1>}

      {selectedSeats.length > 0 && (
        <div className="flex gap-3 items-center">
          <button
            onClick={handleBookSeats}
            className="bg-green-500  text-white px-5 py-2 rounded-lg"
          >
            Confirm Booking ({selectedSeats.length} seats) 
          </button>
          <span>Total Price: ₹{totalPrice}</span>
        </div>
      )}
    </div>
  );
}
