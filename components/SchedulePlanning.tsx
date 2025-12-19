
import React, { useState, useMemo } from 'react';
import { AlertCircle, CheckCircle2, Wand2, UserCheck, UserX, Clock } from 'lucide-react';
import { Nurse, PlannedShifts } from '../types';
import { THAI_MONTHS } from '../constants';

interface SchedulePlanningProps {
  nurses: Nurse[];
  plannedShifts: PlannedShifts;
  onUpdatePlan: (plan: PlannedShifts) => void;
  selectedMonth: number;
  setSelectedMonth: (m: number) => void;
  selectedYear: number;
  setSelectedYear: (y: number) => void;
}

const SchedulePlanning: React.FC<SchedulePlanningProps> = ({ 
  nurses, plannedShifts, onUpdatePlan, 
  selectedMonth, setSelectedMonth, 
  selectedYear, setSelectedYear 
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() + i);

  const getDaysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (month: number, year: number) => new Date(year, month, 1).getDay();

  const calendarDays = useMemo(() => {
    const daysCount = getDaysInMonth(selectedMonth, selectedYear);
    const firstDay = getFirstDayOfMonth(selectedMonth, selectedYear);
    const days = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= daysCount; i++) days.push(i);
    return days;
  }, [selectedMonth, selectedYear]);

  const checkAvailability = (nurse: Nurse, day: number) => {
    const date = new Date(selectedYear, selectedMonth, day);
    const dayOfWeek = date.getDay();
    if (nurse.unavailableDays.includes(dayOfWeek)) return 'unavailable';
    if (nurse.availableDates.includes(day)) return 'preferred';
    return 'available';
  };

  const handleAutoAssign = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const newPlan: PlannedShifts = {};
      const daysCount = getDaysInMonth(selectedMonth, selectedYear);
      
      for (let day = 1; day <= daysCount; day++) {
        const available = nurses.filter(n => checkAvailability(n, day) !== 'unavailable');
        const sorted = [...available].sort((a, b) => {
          const statusA = checkAvailability(a, day);
          const statusB = checkAvailability(b, day);
          if (statusA === 'preferred' && statusB !== 'preferred') return -1;
          if (statusB === 'preferred' && statusA !== 'preferred') return 1;
          return 0;
        });

        newPlan[day] = {
          morning: sorted.length > 0 ? [sorted[0].name] : [],
          afternoon: sorted.length > 1 ? [sorted[1].name] : [],
          night: sorted.length > 2 ? [sorted[2].name] : (sorted.length > 0 ? [sorted[0].name] : [])
        };
      }
      onUpdatePlan(newPlan);
      setIsProcessing(false);
    }, 1200);
  };

  const renderShiftBlock = (day: number) => {
    const shifts = plannedShifts[day];
    if (!shifts) return (
      <div className="flex flex-col items-center justify-center h-full opacity-20 py-4">
        <Clock size={16} />
        <span className="text-[8px] font-bold mt-1 uppercase">No Plan</span>
      </div>
    );

    return (
      <div className="flex flex-col gap-1 mt-2">
        <div className="bg-blue-50 border-l-2 border-blue-400 px-1.5 py-0.5 rounded flex flex-col">
          <span className="text-[7px] font-black text-blue-500 uppercase">เช้า</span>
          <span className="text-[9px] font-bold text-slate-700 truncate">{shifts.morning[0] || '-'}</span>
        </div>
        <div className="bg-amber-50 border-l-2 border-amber-400 px-1.5 py-0.5 rounded flex flex-col">
          <span className="text-[7px] font-black text-amber-500 uppercase">บ่าย</span>
          <span className="text-[9px] font-bold text-slate-700 truncate">{shifts.afternoon[0] || '-'}</span>
        </div>
        <div className="bg-indigo-50 border-l-2 border-indigo-400 px-1.5 py-0.5 rounded flex flex-col">
          <span className="text-[7px] font-black text-indigo-500 uppercase">ดึก</span>
          <span className="text-[9px] font-bold text-slate-700 truncate">{shifts.night[0] || '-'}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-[#111418] tracking-tight">จัดตารางเวร</h2>
          <p className="text-slate-500 font-medium mt-1">วิเคราะห์ความพร้อมและกระจายเวรอัตโนมัติ</p>
        </div>
        
        <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
          <select 
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(Number(e.target.value))}
            className="border-none bg-transparent focus:ring-0 text-sm font-bold text-slate-700"
          >
            {THAI_MONTHS.map((m, i) => <option key={i} value={i}>{m}</option>)}
          </select>
          <div className="h-6 w-px bg-slate-200" />
          <select 
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="border-none bg-transparent focus:ring-0 text-sm font-bold text-slate-700"
          >
            {years.map(y => <option key={y} value={y}>{y + 543}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <div className="xl:col-span-3">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden relative">
            {isProcessing && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center">
                <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
                <p className="font-black text-slate-900">กำลังประมวลผล...</p>
              </div>
            )}
            <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50/50">
              {['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'].map(day => (
                <div key={day} className="py-4 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">{day}</div>
              ))}
            </div>
            <div className="grid grid-cols-7">
              {calendarDays.map((day, idx) => (
                <div key={idx} className={`min-h-[150px] p-2 border-r border-b border-slate-100 last:border-r-0 ${!day ? 'bg-slate-50/30' : ''}`}>
                  {day && (
                    <>
                      <span className="text-xs font-black text-slate-400">{day}</span>
                      {renderShiftBlock(day)}
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 p-6 rounded-3xl text-white shadow-xl relative overflow-hidden">
            <h3 className="font-bold text-lg mb-2">Auto-Assign</h3>
            <p className="text-slate-400 text-xs mb-6">จัดเวรอัตโนมัติจากรายชื่อพยาบาล {nurses.length} ท่าน</p>
            <button 
              onClick={handleAutoAssign}
              disabled={isProcessing || nurses.length === 0}
              className="w-full bg-primary hover:bg-blue-600 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <Wand2 size={18} /> เริ่มจัดตาราง
            </button>
          </div>
          
          <button 
            onClick={() => onUpdatePlan({})}
            className="w-full py-3 text-sm font-bold text-red-500 border border-red-100 rounded-2xl hover:bg-red-50"
          >
            ล้างตารางทั้งหมด
          </button>
        </div>
      </div>
    </div>
  );
};

export default SchedulePlanning;
