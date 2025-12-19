
import React from 'react';
import { Users, UserCheck, CalendarDays, TrendingUp, PieChart as PieChartIcon } from 'lucide-react';
import { Nurse, PlannedShifts, ShiftAssignment } from '../types';

interface DashboardProps {
  nurses: Nurse[];
  plannedShifts: PlannedShifts;
}

const Dashboard: React.FC<DashboardProps> = ({ nurses, plannedShifts }) => {
  const deptCounts = nurses.reduce((acc, nurse) => {
    acc[nurse.department] = (acc[nurse.department] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const depts = Object.keys(deptCounts);
  const maxCount = Math.max(...(Object.values(deptCounts) as number[]), 5);

  // คำนวณจำนวนเวรทั้งหมดที่ลงแล้ว
  // Added explicit types to resolve reduce inference issues where 'day' was being treated as 'unknown'
  const totalAssignedShifts = Object.values(plannedShifts).reduce((total: number, day: ShiftAssignment) => {
    return total + (day.morning.length > 0 ? 1 : 0) + 
                 (day.afternoon.length > 0 ? 1 : 0) + 
                 (day.night.length > 0 ? 1 : 0);
  }, 0);

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-black text-[#111418] tracking-tight">ภาพรวมแดชบอร์ด</h2>
        <p className="text-slate-500 font-medium mt-1">วิเคราะห์ข้อมูลบุคลากรและการจัดเวรปัจจุบัน</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'พยาบาลในระบบ', value: nurses.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'แผนกที่ดูแล', value: depts.length, icon: UserCheck, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'เวรที่ลงแล้ว', value: totalAssignedShifts, icon: CalendarDays, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'ความครอบคลุม', value: `${nurses.length > 0 ? '100%' : '0%'}`, icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
              <p className="text-xl font-black text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900 mb-8">สัดส่วนพยาบาลตามแผนก</h3>
        <div className="space-y-6">
          {depts.map(dept => {
            const count = deptCounts[dept];
            const percentage = (count / maxCount) * 100;
            return (
              <div key={dept} className="space-y-2">
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-slate-700">{dept}</span>
                  <span className="text-primary">{count} คน</span>
                </div>
                <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden">
                  <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${percentage}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
