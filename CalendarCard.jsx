import { useState } from "react";

export default function CalendarCard() {
  const today = new Date();

  const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = Array.from({ length: firstDay }).fill("")
    .concat(Array.from({ length: daysInMonth }, (_, i) => i + 1));

  const isToday = (d) =>
    d === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  return (
    <div className="bg-[#141726] rounded-2xl p-5 shadow-lg w-[320px] text-gray-300">

      {/* MONTH NAME */}
      <div className="text-center text-lg font-semibold text-white mb-4">
        {months[month]}
      </div>

      {/* WEEK DAYS HEADER */}
      <div className="grid grid-cols-7 text-center text-sm text-[#A0A3BD] mb-2">
        <span className="text-red-400">Sun </span>
        <span>Mon </span>
        <span>Tue </span>
        <span>Wed </span>
        <span>Thu </span>
        <span>Fri </span>
        <span>Sat </span>
      </div>

      {/* DATES GRID */}
      <div className="grid grid-cols-7 gap-2 text-center text-sm">
        {days.map((d, i) => (
          <div key={i} className="h-8 flex items-center justify-center">

            {d === "" ? (
              <span></span>
            ) : (
              <span
                className={`
                  w-7 h-7 flex items-center justify-center rounded-full 
                  ${isToday(d) ? "bg-[#4DA2FF] text-white font-semibold shadow-md" : ""}
                  ${i % 7 === 0 ? "text-red-400" : "text-gray-300"}
                `}
              >
                {d}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
