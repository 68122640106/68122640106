
import React from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { PlannedShifts } from '../types';

interface CalendarProps {
  plannedShifts: PlannedShifts;
  month: number;
  year: number;
}

const Calendar: React.FC<CalendarProps> = ({ plannedShifts, month, year }) => {
  const days = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];
  
  const getDaysInMonth = (m: number, y: number) => new Date(y, m + 1, 0).getDate();
  const getFirstDayOfMonth = (m: number, y: number) => new Date(y, m, 1).getDay();

  const totalDays = getDaysInMonth(month, year);
  const startOffset = getFirstDayOfMonth(month, year);

  const renderShiftsForDay = (day: number) => {
    const dayPlan = plannedShifts[day];
    if (!dayPlan) return null;

    return (
      <div className="flex flex-col gap-1 mt-2">
        {dayPlan.morning.length > 0 && (
          <div className="bg-blue-50 border-l-2 border-blue-500 p-1 rounded text-[10px] font-bold text-blue-700 truncate">
            เช้า: {dayPlan.morning[0]}
          </div>
        )}
        {dayPlan.afternoon.length > 0 && (
          <div className="bg-amber-50 border-l-2 border-amber-500 p-1 rounded text-[10px] font-bold text-amber-700 truncate">
            บ่าย: {dayPlan.afternoon[0]}
          </div>
        )}
        {dayPlan.night.length > 0 && (
          <div className="bg-indigo-50 border-l-2 border-indigo-500 p-1 rounded text-[10px] font-bold text-indigo-700 truncate">
            ดึก: {dayPlan.night[0]}
          </div>
        )}
      </div>
    );
  };

  const calendarDays = [];
  for (let i = 0; i < startOffset; i++) calendarDays.push(null);
  for (let i = 1; i <= totalDays; i++) calendarDays.push(i);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full min-h-[600px]">
      <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50/50">
        {days.map(day => (
          <div key={day} className="py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">
            {day}
          </div>
        ))}
      </div>

      <div className="flex-1 grid grid-cols-7 h-full">
        {calendarDays.map((day, idx) => {
          const isWeekend = idx % 7 === 0 || idx % 7 === 6;
          return (
            <div 
              key={idx} 
              className={`min-h-[140px] p-2 border-r border-b border-slate-100 transition-colors hover:bg-slate-50/30 ${
                !day ? 'bg-slate-50/10' : ''
              }`}
            >
              {day && (
                <>
                  <div className="flex justify-between items-start">
                    <span className={`text-xs font-black ${isWeekend ? 'text-red-400' : 'text-slate-400'}`}>
                      {day}
                    </span>
                  </div>
                  {renderShiftsForDay(day)}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
