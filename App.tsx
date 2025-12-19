
import React, { useState, useEffect } from 'react';
import { Search, Bell, Clock as ClockIcon } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Calendar from './components/Calendar';
import StatsCards from './components/StatsCards';
import RightSidebar from './components/RightSidebar';
import TeamView from './components/TeamView';
import Dashboard from './components/Dashboard';
import SchedulePlanning from './components/SchedulePlanning';
import SettingsView from './components/SettingsView';
import { ViewMode, Nurse, PlannedShifts } from './types';
import { MOCK_NURSES, THAI_MONTHS } from './constants';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewMode>(ViewMode.Dashboard);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [currentTime, setCurrentTime] = useState(new Date());

  // อัปเดตเวลาปัจจุบันทุกวินาที
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  
  // จัดการสถานะพยาบาล
  const [nurses, setNurses] = useState<Nurse[]>(() => {
    const saved = localStorage.getItem('hospital_nurses');
    return saved ? JSON.parse(saved) : MOCK_NURSES;
  });

  // จัดการสถานะตารางเวรที่วางแผนไว้
  const [plannedShifts, setPlannedShifts] = useState<PlannedShifts>(() => {
    const key = `planned_shifts_${selectedMonth}_${selectedYear}`;
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : {};
  });

  // อัปเดตตารางเมื่อเปลี่ยนเดือน/ปี
  useEffect(() => {
    const key = `planned_shifts_${selectedMonth}_${selectedYear}`;
    const saved = localStorage.getItem(key);
    setPlannedShifts(saved ? JSON.parse(saved) : {});
  }, [selectedMonth, selectedYear]);

  // บันทึกพยาบาลลง localStorage
  useEffect(() => {
    localStorage.setItem('hospital_nurses', JSON.stringify(nurses));
  }, [nurses]);

  const handleAddNurse = (newNurse: Nurse) => {
    setNurses(prev => [newNurse, ...prev]);
  };

  const handleUpdateNurse = (updatedNurse: Nurse) => {
    setNurses(prev => prev.map(n => n.id === updatedNurse.id ? updatedNurse : n));
  };

  const handleDeleteNurse = (id: string) => {
    setNurses(prev => prev.filter(n => n.id !== id));
  };

  const handleUpdatePlan = (newPlan: PlannedShifts) => {
    setPlannedShifts(newPlan);
    const key = `planned_shifts_${selectedMonth}_${selectedYear}`;
    localStorage.setItem(key, JSON.stringify(newPlan));
  };

  const getTitle = () => {
    switch(activeView) {
      case ViewMode.Dashboard: return "แดชบอร์ด";
      case ViewMode.Schedule: return "ตารางเวรรวม";
      case ViewMode.TeamView: return "รายชื่อพยาบาล";
      case ViewMode.Planning: return "จัดตารางเวร";
      case ViewMode.Settings: return "ตั้งค่าระบบ";
      default: return "";
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = (date: Date) => {
    return `${date.getDate()} ${THAI_MONTHS[date.getMonth()]} ${date.getFullYear() + 543}`;
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-light text-[#111418] font-display">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />

      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 shadow-sm z-10">
          <div className="flex items-center gap-4 text-slate-400">
            <Search size={20} />
            <input 
              className="bg-transparent border-none focus:ring-0 text-sm w-64 p-0 placeholder-slate-400 text-slate-900 font-medium" 
              placeholder="ค้นหาข้อมูล..." 
              type="text"
            />
          </div>
          
          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-2 text-primary font-black text-sm bg-primary/5 px-4 py-1.5 rounded-full border border-primary/10">
              <ClockIcon size={16} />
              <span>{formatDate(currentTime)} | {formatTime(currentTime)} น.</span>
            </div>
            
            <div className="flex items-center gap-6">
              <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-all active:scale-90">
                <Bell size={22} />
                <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-8">
            
            <div className="flex-1 flex flex-col gap-6">
              {activeView === ViewMode.Dashboard && (
                <Dashboard nurses={nurses} plannedShifts={plannedShifts} />
              )}

              {activeView === ViewMode.Schedule && (
                <>
                  <div className="flex justify-between items-end">
                    <div>
                      <h2 className="text-3xl font-black text-[#111418] tracking-tight">{getTitle()}</h2>
                      <p className="text-slate-500 font-medium mt-1">มุมมองตารางเวรทั้งหมดที่อนุมัติแล้ว</p>
                    </div>
                  </div>
                  <StatsCards plannedShifts={plannedShifts} />
                  <Calendar 
                    plannedShifts={plannedShifts} 
                    month={selectedMonth} 
                    year={selectedYear} 
                  />
                </>
              )}

              {activeView === ViewMode.TeamView && (
                <TeamView 
                  nurses={nurses} 
                  onAdd={handleAddNurse} 
                  onUpdate={handleUpdateNurse} 
                  onDelete={handleDeleteNurse} 
                />
              )}

              {activeView === ViewMode.Planning && (
                <SchedulePlanning 
                  nurses={nurses} 
                  plannedShifts={plannedShifts}
                  onUpdatePlan={handleUpdatePlan}
                  selectedMonth={selectedMonth}
                  setSelectedMonth={setSelectedMonth}
                  selectedYear={selectedYear}
                  setSelectedYear={setSelectedYear}
                />
              )}

              {activeView === ViewMode.Settings && (
                <SettingsView />
              )}
            </div>

            <RightSidebar 
              plannedShifts={plannedShifts} 
              nurses={nurses} 
              selectedMonth={selectedMonth}
              selectedYear={selectedYear}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
