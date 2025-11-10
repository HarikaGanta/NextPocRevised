import SeatCard from './SeatCard';

export default function SeatGrid({ seats, selectedSeats, setSelectedSeats, setTotalPrice }: any) {

  function toggleSeat(seat: any) {
    if (seat.status === "Booked") return;

    const isSelected = selectedSeats.includes(seat.seatId);

    if (isSelected) {
      setSelectedSeats((prev: number[]) => prev.filter((id) => id !== seat.seatId));
      setTotalPrice( (prev:number)=> prev - seat.price);
    } else {
      setSelectedSeats((prev: number[]) => [...prev, seat.seatId]);
      setTotalPrice((prev:number)=> prev + seat.price);
    }
  }

  return (
    <div className="grid grid-cols-5 gap-4 mt-4">
      {seats.map((seat: any) => (
        <SeatCard
          key={seat.seatId}
          seat={seat}
          selected={selectedSeats.includes(seat.seatId)}
          onClick={() => toggleSeat(seat)}
        />
      ))}
    </div>
  );
}
