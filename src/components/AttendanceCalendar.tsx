"use client";

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import SectionHeader from './SectionHeader';

const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

// Data mapped exactly to match Image 1
const statusMap: Record<number, 'present' | 'absent' | 'half'> = {
  1: 'absent',
  2: 'present', 3: 'present', 4: 'present', 5: 'present', 6: 'present', 7: 'present',
  8: 'present', 9: 'present', 10: 'present', 11: 'present',
  12: 'half',
  13: 'present', 14: 'present', 15: 'present', 16: 'present', 17: 'present', 18: 'present', 19: 'present', 20: 'present', 21: 'present', 22: 'present', 23: 'present',
  24: 'absent',
  25: 'present', 26: 'present', 27: 'present', 28: 'present',
};

export default function AttendanceCalendar() {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="bg-white border border-border-light rounded-2xl p-6 flex flex-col h-full shadow-xs">
      <SectionHeader title="Attendance" className="mb-4" />

      <div className="flex justify-between items-center mb-6 px-2">
        <button className="p-1 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="text-sm font-bold text-gray-800">May 2026</span>
        <button className="p-1 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-y-3 gap-x-1 mb-6">
        {daysOfWeek.map((day) => (
          <div key={day} className="text-center text-[10px] font-bold text-gray-400 tracking-wider mb-1">
            {day}
          </div>
        ))}

        {days.map((day) => {
          const status = statusMap[day];
          return (
            <div key={day} className="flex justify-center items-center h-8">
              <span
                className={cn(
                  'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all',
                  status === 'present' && 'bg-brand-green text-white',
                  status === 'absent' && 'bg-red-600 text-white',
                  status === 'half' && 'bg-orange-500 text-white',
                  !status && 'text-gray-700'
                )}
              >
                {day}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-auto flex justify-around items-center pt-4 border-t border-border-light/40">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-brand-green"></div>
          <span className="text-[11px] text-gray-600 font-medium">Present</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-orange-500"></div>
          <span className="text-[11px] text-gray-600 font-medium">Half Day</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-600"></div>
          <span className="text-[11px] text-gray-600 font-medium">Absent</span>
        </div>
      </div>
    </div>
  );
}

