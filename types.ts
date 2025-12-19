
export type ShiftType = 'morning' | 'afternoon' | 'night' | 'leave' | 'float';

export interface Shift {
  id: string;
  day: number;
  timeRange: string;
  location: string;
  type: ShiftType;
  confirmed?: boolean;
}

export interface RequestItem {
  id: string;
  type: string;
  status: string;
  dateRange: string;
  description?: string;
  opacity?: number;
}

export interface ShiftAssignment {
  morning: string[];
  afternoon: string[];
  night: string[];
}

export type PlannedShifts = Record<number, ShiftAssignment>;

export interface Nurse {
  id: string;
  name: string;
  department: string;
  phone: string;
  avatar: string;
  unavailableDays: number[]; // 0 (Sun) - 6 (Sat)
  availableDates: number[];  // 1 - 31
}

export enum ViewMode {
  Dashboard = 'dashboard',
  Schedule = 'schedule',
  TeamView = 'team',
  Planning = 'planning',
  Settings = 'settings'
}
