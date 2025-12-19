
import React from 'react';
import { Clock, CheckCircle2, AlertTriangle } from 'lucide-react';
import { PlannedShifts } from '../types';

interface StatsCardsProps {
  plannedShifts: PlannedShifts;
}

const StatsCards: React.FC<StatsCardsProps> = ({ plannedShifts }) => {
  const daysWithShifts = Object.keys(plannedShifts).length;
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
        <div className="p-2 bg-blue-50 rounded-lg w-fit">
          <Clock className="text-primary" size={20} />
        </div>
        <div className="mt-4">
          <p className="text-2xl font-black text-[#111418]">{daysWithShifts * 24} ชม.</p>
          <p className="text-xs text-slate-500 font-bold uppercase">รวมชั่วโมงเวรทั้งหมด</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
        <div className="p-2 bg-green-50 rounded-lg w-fit">
          <CheckCircle2 className="text-green-600" size={20} />
        </div>
        <div className="mt-4">
          <p className="text-2xl font-black text-[#111418]">{daysWithShifts} วัน</p>
          <p className="text-xs text-slate-500 font-bold uppercase">วันที่ลงเวรแล้ว</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
        <div className="p-2 bg-orange-50 rounded-lg w-fit">
          <AlertTriangle className="text-orange-600" size={20} />
        </div>
        <div className="mt-4">
          <p className="text-2xl font-black text-[#111418]">ปกติ</p>
          <p className="text-xs text-slate-500 font-bold uppercase">สถานะกำลังพล</p>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;
