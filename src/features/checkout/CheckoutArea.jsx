import { useSelector, useDispatch } from "react-redux";
import { checkout, removeAllCart, totalAmount } from "../seat/seatSlice";
import { X } from "lucide-react";
import { use } from "react";

export default function CheckoutArea() {
  const dispatch = useDispatch();
  const seatCart = useSelector((state) => state.seat.seatCart);
  const total = useSelector(totalAmount);

  return (
    <div className="bg-white p-5 rounded-b">
      <div className="py-3 flex gap-2 text-lg font-bold border-b border-olive-300">
        <div className="w-10 h-6 bg-green-500 text-white text-center">P</div>
        <div>Iron Man 3</div>
      </div>
      <div className="py-3 flex justify-between items-center gap-5 border-b border-olive-300">
        <div className="text-nowrap">Chỗ ngồi</div>
        {seatCart.length !== 0 && (
          <div className="flex gap-3 items-center border border-olive-300 p-2 rounded">
            <div className="flex flex-wrap gap-3 ">
              {seatCart.map((item) => {
                return <span key={item.soGhe}>{item.soGhe}</span>;
              })}
            </div>
            <button
              className="bg-red-500 rounded-full"
              onClick={() => dispatch(removeAllCart())}
            >
              <X className=" text-white" />
            </button>
          </div>
        )}
      </div>
      <div className="py-3 flex justify-between items-center">
        <div>
          <h3>Tạm tính</h3>
          <span>{total.toLocaleString("vi-VN")}đ</span>
        </div>
        {total > 0 && (
          <button
            className="bg-purple-500 px-5 py-2 text-white font-bold rounded"
            onClick={() => dispatch(checkout())}
          >
            Mua vé
          </button>
        )}
      </div>
    </div>
  );
}
