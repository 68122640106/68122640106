
import React, { useState, useEffect } from 'react';
import { Lock, Key, ShieldCheck, User, Save, LogOut, AlertCircle, CheckCircle2 } from 'lucide-react';

const SettingsView: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  // สถานะการเปลี่ยนรหัสผ่าน
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // ดึงรหัสผ่านปัจจุบันจาก LocalStorage หรือใช้ค่าเริ่มต้น
  const getCurrentAdminPassword = () => {
    return localStorage.getItem('admin_config_password') || 'admin123';
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const storedPassword = getCurrentAdminPassword();
    
    if (username === 'admin' && password === storedPassword) {
      setIsLoggedIn(true);
      setError('');
      setPassword('');
    } else {
      setError('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
    }
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 4) {
      setError('รหัสผ่านต้องมีความยาวอย่างน้อย 4 ตัวอักษร');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('รหัสผ่านใหม่และการยืนยันไม่ตรงกัน');
      return;
    }

    localStorage.setItem('admin_config_password', newPassword);
    setSuccessMsg('บันทึกรหัสผ่านใหม่เรียบร้อยแล้ว');
    setError('');
    setNewPassword('');
    setConfirmPassword('');
    
    // แสดงข้อความสำเร็จ 3 วินาที
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
    setError('');
    setSuccessMsg('');
  };

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] animate-in fade-in duration-500">
        <div className="bg-white w-full max-w-md p-8 rounded-3xl border border-slate-200 shadow-xl">
          <div className="flex flex-col items-center mb-8">
            <div className="p-4 bg-primary/10 rounded-2xl mb-4 text-primary">
              <Lock size={40} />
            </div>
            <h3 className="text-2xl font-black text-slate-900">การตั้งค่าระบบ</h3>
            <p className="text-slate-500 font-medium text-sm text-center mt-2">
              กรุณาเข้าสู่ระบบด้วยบัญชีผู้ดูแลระบบเพื่อดำเนินการต่อ
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">ชื่อผู้ใช้</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-slate-50 border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-primary focus:border-primary transition-all"
                  placeholder="admin"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">รหัสผ่าน</label>
              <div className="relative">
                <Key className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-primary focus:border-primary transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-500 bg-red-50 p-3 rounded-xl text-xs font-bold animate-in slide-in-from-top-2">
                <AlertCircle size={14} />
                {error}
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-100 transition-all active:scale-95 flex items-center justify-center gap-2 mt-2"
            >
              <ShieldCheck size={20} />
              เข้าสู่ระบบ
            </button>
          </form>
          
          <p className="text-[10px] text-slate-400 text-center mt-6 uppercase font-bold tracking-widest">
            Hospital Management System v1.0
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-[#111418] tracking-tight">ตั้งค่าความปลอดภัย</h2>
          <p className="text-slate-500 font-medium mt-1">จัดการรหัสผ่านและสิทธิ์การเข้าถึงข้อมูลผู้ดูแลระบบ</p>
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-red-500 border border-red-100 bg-white rounded-xl hover:bg-red-50 transition-all active:scale-95 shadow-sm"
        >
          <LogOut size={16} />
          ออกจากระบบ
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-blue-50 text-primary rounded-xl">
              <Key size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">เปลี่ยนรหัสผ่านผู้ดูแลระบบ</h3>
          </div>

          <form onSubmit={handleChangePassword} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">รหัสผ่านใหม่</label>
              <input 
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-xl border-slate-200 focus:border-primary focus:ring-primary text-sm p-3" 
                placeholder="กรอกรหัสผ่านใหม่"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">ยืนยันรหัสผ่านใหม่อีกครั้ง</label>
              <input 
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-xl border-slate-200 focus:border-primary focus:ring-primary text-sm p-3" 
                placeholder="ยืนยันรหัสผ่านใหม่"
                required
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-500 bg-red-50 p-3 rounded-xl text-xs font-bold">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            {successMsg && (
              <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-xl text-xs font-bold animate-in zoom-in-95">
                <CheckCircle2 size={16} />
                {successMsg}
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-primary hover:bg-blue-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-100 transition-all active:scale-95"
            >
              <Save size={18} />
              บันทึกรหัสผ่านใหม่
            </button>
          </form>
        </div>

        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 flex flex-col justify-center border-dashed">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm text-slate-300">
              <ShieldCheck size={32} />
            </div>
            <h4 className="font-bold text-slate-900">คำแนะนำความปลอดภัย</h4>
            <ul className="text-sm text-slate-500 space-y-2 text-left list-disc list-inside px-4">
              <li>ใช้รหัสผ่านที่เดายากและไม่ซ้ำกับบริการอื่น</li>
              <li>ควรเปลี่ยนรหัสผ่านทุกๆ 90 วัน เพื่อความปลอดภัย</li>
              <li>อย่าแบ่งปันชื่อผู้ใช้ "admin" และรหัสผ่านให้กับผู้ที่ไม่เกี่ยวข้อง</li>
              <li>ระบบจะบันทึกรหัสผ่านไว้ในอุปกรณ์นี้เท่านั้น</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
