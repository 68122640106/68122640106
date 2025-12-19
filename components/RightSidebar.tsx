
import React from 'react';
import { Clock, MapPin, UserCheck } from 'lucide-react';
import { PlannedShifts, Nurse } from '../types';
import { THAI_MONTHS } from '../constants';

interface RightSidebarProps {
  plannedShifts: PlannedShifts;
  nurses: Nurse[];
  selectedMonth: number;
  selectedYear: number;
}

const RightSidebar: React.FC<RightSidebarProps> = ({ 
  plannedShifts, 
  nurses, 
  selectedMonth, 
  selectedYear 
}) => {
  const now = new Date();
  const isCurrentMonth = now.getMonth() === selectedMonth && now.getFullYear() === selectedYear;
  const today = isCurrentMonth ? now.getDate() : 1;

  // หาเวรลำดับถัดไปที่ใกล้ที่สุด
  const shiftDays = Object.keys(plannedShifts).map(Number).sort((a, b) => a - b);
  const nextShiftDay = shiftDays.find(d => d >= today) || shiftDays[0];

  const nextShift = nextShiftDay ? plannedShifts[nextShiftDay] : null;

  return (
    <div className="w-full lg:w-[320px] shrink-0 flex flex-col gap-6">
      <div className="bg-gradient-to-br from-primary to-blue-600 rounded-3xl p-6 text-white shadow-lg overflow-hidden relative">
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
        
        <h3 className="text-blue-100 text-[10px] font-black uppercase tracking-widest mb-1 relative z-10">เวรถัดไป (รวมวอร์ด)</h3>
        {nextShift ? (
          <div className="relative z-10">
            <p className="text-2xl font-black mb-6">
              วันที่ {nextShiftDay} {THAI_MONTHS[selectedMonth]}
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-white/10 p-3 rounded-2xl border border-white/5 backdrop-blur-sm">
                <Clock size={16} className="text-blue-200" />
                <span className="text-xs font-bold">เช้า: {nextShift.morning[0] || '-'}</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 p-3 rounded-2xl border border-white/5 backdrop-blur-sm">
                <MapPin size={16} className="text-blue-200" />
                <span className="text-xs font-bold truncate">ICU / ER / OPD</span>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-sm font-bold opacity-60 relative z-10 mt-2">ยังไม่มีการจัดเวรในเดือนนี้</p>
        )}
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold flex items-center gap-2 text-slate-900">
            <UserCheck size={18} className="text-primary" />
            สรุปความพร้อม
          </h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="text-slate-500">บุคลากรทั้งหมด</span>
            <span className="bg-slate-100 px-2 py-1 rounded-md text-slate-900">{nurses.length} ท่าน</span>
          </div>
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="text-slate-500">เวรดึก (คืนนี้)</span>
            <span className={`px-2 py-1 rounded-md ${plannedShifts[now.getDate()]?.night[0] ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-50 text-slate-400'}`}>
              {plannedShifts[now.getDate()]?.night[0] || 'ยังไม่ระบุ'}
            </span>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-slate-100">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">สถานะระบบ</p>
          <div className="flex items-center gap-2 text-xs font-bold text-green-600">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            ออนไลน์ - ข้อมูลเป็นปัจจุบัน
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;
