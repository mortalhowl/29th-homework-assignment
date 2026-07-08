import SeatMap from "../../features/seat/SeatMap";
import SeatNote from "../../features/seat/SeatNote";
import CheckoutArea from "../../features/checkout/CheckoutArea";

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-5 justify-between border border-olive-300 rounded">
      <div className="w-full flex flex-col">
        <SeatMap />
        <SeatNote />
      </div>
      <div className="w-full">
        <CheckoutArea />
      </div>
    </div>
  );
}
