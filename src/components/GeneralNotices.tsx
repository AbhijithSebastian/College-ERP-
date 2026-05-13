import React from 'react';
import { AlertCircle } from 'lucide-react';
import SectionHeader from './SectionHeader';

const notices = [
  {
    text: 'Punching system under maintenance tomorrow. Report to the warden before leaving and returning.',
    date: '23 May',
    iconColor: 'text-orange-500',
    iconBg: 'bg-orange-50',
  },
  {
    text: 'Mess will be closed on next sunday (25th may, 2026)',
    date: '21 May',
    iconColor: 'text-purple-600',
    iconBg: 'bg-purple-50',
  },
  {
    text: 'Maintenance works in 2nd floor on 22nd may',
    date: '19 May',
    iconColor: 'text-purple-600',
    iconBg: 'bg-purple-50',
  },
];

export default function GeneralNotices() {
  return (
    <div className="bg-white border border-border-light rounded-2xl p-6 shadow-xs">
      <SectionHeader title="Notices" className="mb-5" />

      <div className="flex flex-col gap-4">
        {notices.map((notice, idx) => (
          <div key={idx} className="flex items-center gap-4">
            <div className={`w-8 h-8 rounded-full ${notice.iconBg} flex items-center justify-center shrink-0`}>
              <AlertCircle className={`w-4 h-4 ${notice.iconColor}`} />
            </div>
            <p className="flex-1 text-xs sm:text-sm text-gray-600 mr-4">
              {notice.text}
            </p>
            <span className="text-xs text-gray-400 whitespace-nowrap font-medium">{notice.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

