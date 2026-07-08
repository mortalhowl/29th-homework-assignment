import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { toggleSeat } from "./seatSlice";

export default function SeatMap() {
  const dispatch = useDispatch();
  const seatData = useSelector((state) => state.seat.seatData);
  const seatCart = useSelector((state) => state.seat.seatCart);

  const handleSeatChange = (seat) => {
    dispatch(toggleSeat(seat));
  };

  return (
    <div>
      <TransformWrapper
        initialScale={1}
        minScale={0.8}
        maxScale={1.5}
        centerOnInit={true}
        wheel={{ step: 0.015 }}
        doubleClick={{ disabled: true }}
      >
        <TransformComponent wrapperStyle={{ width: "100%", height: "500px" }}>
          <div>
            <div className="flex flex-col justify-center items-center">
              <div className="w-3/4 h-3 bg-white"></div>
              <div className="text-white uppercase mt-2">Màn hình</div>
            </div>

            {seatData?.map((row, index) => {
              if (index === 0)
                return (
                  <div key={index} className="flex">
                    <div className="w-10 h-10 flex justify-center items-center text-white">
                      {row.hang}
                    </div>
                    {row.danhSachGhe.map((seat, index) => {
                      return (
                        <div
                          key={index}
                          className="w-10 h-10 m-1 flex justify-center items-center text-white font-semibold text-md"
                        >
                          {seat.soGhe}
                        </div>
                      );
                    })}
                  </div>
                );
              return (
                <div key={index} className="flex">
                  <div className="w-10 h-10 flex justify-center items-center text-white">
                    {row.hang}
                  </div>
                  {row.danhSachGhe.map((seat, index) => {
                    return (
                      <label
                        key={index}
                        className={`select-none ${seat.daDat ? `` : `cursor-pointer`}`}
                      >
                        <input
                          type="checkbox"
                          value={seat.soGhe}
                          className="sr-only peer"
                          disabled={seat.daDat}
                          checked={seatCart?.includes(seat)}
                          onChange={() => handleSeatChange(seat)}
                        />
                        <div className="w-10 h-10 m-1 flex justify-center items-center text-white font-semibold text-md bg-red-500 rounded peer-checked:bg-purple-500 peer-checked:ring-2 peer-disabled:bg-gray-600">
                          {seat.soGhe}
                        </div>
                      </label>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </TransformComponent>
      </TransformWrapper>
    </div>
  );
}
