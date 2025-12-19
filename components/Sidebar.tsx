
import React from 'react';
import { LayoutDashboard, Calendar, Users, Wand2, Settings } from 'lucide-react';
import { ViewMode } from '../types';
import { HOSPITAL_LOGO, USER_AVATAR } from '../constants';

interface SidebarProps {
  activeView: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange }) => {
  const navItems = [
    { id: ViewMode.Dashboard, label: 'แดชบอร์ด', icon: LayoutDashboard },
    { id: ViewMode.Schedule, label: 'ตารางเวรของฉัน', icon: Calendar },
    { id: ViewMode.TeamView, label: 'รายชื่อพยาบาล', icon: Users },
    { id: ViewMode.Planning, label: 'จัดตารางเวร', icon: Wand2 },
    { id: ViewMode.Settings, label: 'ตั้งค่าระบบ', icon: Settings },
  ];

  return (
    <aside className="w-[280px] bg-white border-r border-slate-200 flex flex-col h-full shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div 
          className="bg-center bg-no-repeat bg-cover rounded-full h-10 w-10 shrink-0" 
          style={{ backgroundImage: `url("${HOSPITAL_LOGO}")` }}
        />
        <h1 className="text-lg font-bold leading-tight">โรงพยาบาลเทพสตรี</h1>
      </div>

      <nav className="flex-1 px-4 flex flex-col gap-2 overflow-y-auto mt-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                isActive 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[15px] font-semibold">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200">
        <div className="flex items-center gap-3">
          <div 
            className="bg-center bg-no-repeat bg-cover rounded-full h-10 w-10 shrink-0" 
            style={{ backgroundImage: `url("${USER_AVATAR}")` }}
          />
          <div className="flex flex-col">
            <p className="text-sm font-bold">พยาบาลศิริพร</p>
            <p className="text-xs text-slate-500">หัวหน้าพยาบาล - ICU</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
