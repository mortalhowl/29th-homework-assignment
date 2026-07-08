const notes = [
  {
    status: "Đã đặt",
    bgColor: "bg-gray-600",
  },
  {
    status: "Ghế thường",
    bgColor: "bg-red-500",
  },
  {
    status: "Ghế bạn chọn",
    bgColor: "bg-purple-500 ring-1 ring-white",
  },
];

export default function SeatNote() {
  return (
    <div className="max-w-md mx-auto mt-5 px-3 grid grid-cols-3 gap-5">
      {notes.map((note, index) => {
        return (
          <label key={index} className="flex items-center gap-2">
            <div
              className={`w-5 h-5 rounded-xs flex items-center justify-center transition-colors ${note.bgColor}`}
            ></div>
            <span className="text-white text-xs">{note.status}</span>
          </label>
        );
      })}
    </div>
  );
}
