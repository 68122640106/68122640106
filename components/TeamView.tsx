
import React, { useState } from 'react';
// Added User icon to the imports from lucide-react
import { Plus, X, Phone, Edit2, Trash2, AlertCircle, Check, User } from 'lucide-react';
import { Nurse } from '../types';

interface TeamViewProps {
  nurses: Nurse[];
  onAdd: (nurse: Nurse) => void;
  onUpdate: (nurse: Nurse) => void;
  onDelete: (id: string) => void;
}

const TeamView: React.FC<TeamViewProps> = ({ nurses, onAdd, onUpdate, onDelete }) => {
  const [showForm, setShowForm] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  
  // Form States
  const [newName, setNewName] = useState('');
  const [newDept, setNewDept] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newAvatar, setNewAvatar] = useState('https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=150&h=150&auto=format&fit=crop');
  const [newUnavailDays, setNewUnavailDays] = useState<number[]>([]);
  const [newAvailDates, setNewAvailDates] = useState<number[]>([]);

  const weekDays = [
    { id: 0, label: 'อา.' }, { id: 1, label: 'จ.' }, { id: 2, label: 'อ.' },
    { id: 3, label: 'พ.' }, { id: 4, label: 'พฤ.' }, { id: 5, label: 'ศ.' }, { id: 6, label: 'ส.' }
  ];

  const resetForm = () => {
    setNewName('');
    setNewDept('');
    setNewPhone('');
    setNewUnavailDays([]);
    setNewAvailDates([]);
    setEditMode(false);
    setCurrentId(null);
  };

  const handleOpenEdit = (nurse: Nurse) => {
    setNewName(nurse.name);
    setNewDept(nurse.department);
    setNewPhone(nurse.phone);
    setNewAvatar(nurse.avatar);
    setNewUnavailDays(nurse.unavailableDays);
    setNewAvailDates(nurse.availableDates);
    setCurrentId(nurse.id);
    setEditMode(true);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nurseData: Nurse = {
      id: editMode && currentId ? currentId : `n${Date.now()}`,
      name: newName,
      department: newDept,
      phone: newPhone,
      avatar: newAvatar,
      unavailableDays: newUnavailDays,
      availableDates: newAvailDates
    };

    if (editMode) {
      onUpdate(nurseData);
    } else {
      onAdd(nurseData);
    }
    
    resetForm();
    setShowForm(false);
  };

  const handleDeleteClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (deletingId === id) {
      onDelete(id);
      setDeletingId(null);
    } else {
      setDeletingId(id);
      // ยกเลิกสถานะลบหลังจากผ่านไป 3 วินาทีถ้าไม่กดยืนยัน
      setTimeout(() => setDeletingId(null), 3000);
    }
  };

  const toggleDay = (id: number) => {
    setNewUnavailDays(prev => 
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    );
  };

  const toggleDate = (date: number) => {
    setNewAvailDates(prev => 
      prev.includes(date) ? prev.filter(d => d !== date) : [...prev, date]
    );
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-[#111418] tracking-tight">รายชื่อพยาบาล</h2>
          <p className="text-slate-500 font-medium mt-1">จัดการข้อมูลบุคลากรและความสะดวกในการเข้าเวร ({nurses.length} ท่าน)</p>
        </div>
        <button 
          onClick={() => { resetForm(); setShowForm(true); }}
          className="bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-md shadow-blue-200 flex items-center gap-2 active:scale-95"
        >
          <Plus size={18} strokeWidth={3} />
          เพิ่มรายชื่อใหม่
        </button>
      </div>

      {/* Nurses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {nurses.map(nurse => {
          const isConfirmingDelete = deletingId === nurse.id;
          return (
            <div key={nurse.id} className={`bg-white rounded-2xl border ${isConfirmingDelete ? 'border-red-300 ring-2 ring-red-100 bg-red-50/10' : 'border-slate-200'} p-6 flex flex-col sm:flex-row gap-6 hover:shadow-lg transition-all group relative overflow-hidden`}>
              <div className="relative shrink-0">
                <div 
                  className="w-24 h-24 rounded-2xl bg-slate-100 bg-cover bg-center border-2 border-white shadow-sm"
                  style={{ backgroundImage: `url("${nurse.avatar}")` }}
                />
                <div className="absolute -bottom-2 -right-2 bg-green-500 border-2 border-white w-5 h-5 rounded-full" />
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-[#111418]">{nurse.name}</h3>
                    <p className="text-primary font-bold text-sm">{nurse.department}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {!isConfirmingDelete ? (
                      <>
                        <button 
                          onClick={() => handleOpenEdit(nurse)}
                          className="p-2.5 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-xl transition-all"
                          title="แก้ไขข้อมูล"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button 
                          onClick={(e) => handleDeleteClick(e, nurse.id)}
                          className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                          title="ลบรายชื่อ"
                        >
                          <Trash2 size={18} />
                        </button>
                      </>
                    ) : (
                      <div className="flex items-center gap-1 animate-in zoom-in-90 duration-200">
                        <button 
                          onClick={(e) => handleDeleteClick(e, nurse.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 shadow-md transition-all active:scale-95"
                        >
                          <Check size={14} /> ยืนยันลบ
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); setDeletingId(null); }}
                          className="bg-slate-200 hover:bg-slate-300 text-slate-700 p-1.5 rounded-lg transition-all"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Phone size={14} className="text-slate-400" />
                    <span className="font-medium">{nurse.phone}</span>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">ไม่สะดวกวัน:</p>
                    <div className="flex flex-wrap gap-1">
                      {weekDays.map(d => (
                        <span key={d.id} className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          nurse.unavailableDays.includes(d.id) 
                            ? 'bg-red-50 text-red-600 border border-red-100' 
                            : 'bg-slate-50 text-slate-400 border border-slate-100'
                        }`}>
                          {d.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">สะดวกวันที่:</p>
                    <p className="text-xs font-bold text-slate-600">
                      {nurse.availableDates.length > 0 
                        ? nurse.availableDates.sort((a,b)=>a-b).join(', ') 
                        : 'ไม่ระบุ'}
                    </p>
                  </div>
                </div>
              </div>

              {isConfirmingDelete && (
                <div className="absolute top-2 right-2 flex items-center gap-1 text-[10px] font-black text-red-500 bg-red-50 px-2 py-1 rounded-full animate-pulse">
                  <AlertCircle size={10} /> กดอีกครั้งเพื่อยืนยัน
                </div>
              )}
            </div>
          );
        })}
        {nurses.length === 0 && (
          <div className="col-span-full py-20 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
            {/* User is now imported from lucide-react */}
            <User className="mx-auto text-slate-200 mb-4" size={48} />
            <p className="text-slate-500 font-bold">ไม่พบรายชื่อพยาบาล</p>
            <p className="text-slate-400 text-sm">กรุณากดปุ่มเพิ่มรายชื่อใหม่ด้านบน</p>
          </div>
        )}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl p-8 animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-black text-[#111418]">{editMode ? 'แก้ไขข้อมูลพยาบาล' : 'เพิ่มพยาบาลใหม่'}</h3>
              <button onClick={() => setShowForm(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X size={24} className="text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">ชื่อ-นามสกุล</label>
                  <input 
                    required 
                    value={newName}
                    onChange={e => setNewName(e.target.value)}
                    className="w-full rounded-xl border-slate-200 focus:border-primary focus:ring-primary text-sm p-3" 
                    placeholder="เช่น พยาบาลมานี มีใจ" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">เบอร์โทรศัพท์</label>
                  <input 
                    required 
                    value={newPhone}
                    onChange={e => setNewPhone(e.target.value)}
                    className="w-full rounded-xl border-slate-200 focus:border-primary focus:ring-primary text-sm p-3" 
                    placeholder="เช่น 081-xxx-xxxx" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">แผนก/วอร์ด</label>
                <select 
                  required
                  value={newDept}
                  onChange={e => setNewDept(e.target.value)}
                  className="w-full rounded-xl border-slate-200 focus:border-primary focus:ring-primary text-sm p-3"
                >
                  <option value="">เลือกแผนก</option>
                  <option value="ICU วอร์ด A">ICU วอร์ด A</option>
                  <option value="แผนกฉุกเฉิน (ER)">แผนกฉุกเฉิน (ER)</option>
                  <option value="แผนกผู้ป่วยนอก (OPD)">แผนกผู้ป่วยนอก (OPD)</option>
                  <option value="แผนกศัลยกรรม">แผนกศัลยกรรม</option>
                </select>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  วันในสัปดาห์ที่ไม่สะดวก
                </label>
                <div className="grid grid-cols-7 gap-2">
                  {weekDays.map(d => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => toggleDay(d.id)}
                      className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                        newUnavailDays.includes(d.id)
                          ? 'bg-red-500 border-red-500 text-white shadow-md'
                          : 'bg-white border-slate-200 text-slate-500 hover:border-red-200'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  วันที่สะดวกเข้าเวรในเดือนนี้
                </label>
                <div className="grid grid-cols-7 sm:grid-cols-10 gap-2">
                  {Array.from({ length: 31 }).map((_, i) => {
                    const date = i + 1;
                    const isActive = newAvailDates.includes(date);
                    return (
                      <button
                        key={date}
                        type="button"
                        onClick={() => toggleDate(date)}
                        className={`aspect-square flex items-center justify-center rounded-lg text-[10px] font-bold transition-all border ${
                          isActive
                            ? 'bg-primary border-primary text-white shadow-sm'
                            : 'bg-white border-slate-100 text-slate-400 hover:border-primary/30'
                        }`}
                      >
                        {date}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all"
                >
                  ยกเลิก
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-primary text-white rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg shadow-blue-100"
                >
                  {editMode ? 'บันทึกการแก้ไข' : 'บันทึกรายชื่อใหม่'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamView;
