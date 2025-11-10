import { MdEventSeat, MdOutlineChairAlt } from "react-icons/md";
import { FaChair } from "react-icons/fa";
import { GiSleepingBag } from "react-icons/gi";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function SeatCard({ seat, selected, onClick }: any) {
  const seatTypeIcon: Record<string, any> = {
    Economy: FaChair,
    Regular: MdOutlineChairAlt,
    Premium: MdEventSeat,
    Sleeper: GiSleepingBag,
  };

  const Icon = seatTypeIcon[seat.seatType] || MdEventSeat;

  const getSeatStyle = () => {
    if (seat.status === 'Booked') return 'text-gray-400 cursor-not-allowed';
    if (selected) return 'text-white bg-green-400';
    switch (seat.seatType) {
      case 'Economy': return 'text-blue-500 hover:text-blue-700';
      case 'Regular': return 'text-yellow-500 hover:text-yellow-700';
      case 'Premium': return 'text-purple-500 hover:text-purple-700';
      case 'Sleeper': return 'text-red-500 hover:text-red-700';
      default: return 'text-gray-700 hover:text-gray-900';
    }
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          onClick={onClick}
          disabled={seat.status === 'Booked'}
          className={`rounded-lg border p-3 flex gap-5 items-center justify-center transition ${getSeatStyle()}`}
        >
          <Icon size={24} className="mb-1" />
          <span className="font-xl">{seat.seatNumber}</span>
          <span className="text-sm font-semibold">₹{seat.price}</span>
        </button>
      </TooltipTrigger>
      <TooltipContent> <span className="text-md text-white-600">{seat.seatType} {seat.status}</span></TooltipContent>
    </Tooltip>
  );
}
