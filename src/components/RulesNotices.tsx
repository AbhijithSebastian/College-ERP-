import React from 'react';
import { Clock, VolumeX, CigaretteOff } from 'lucide-react';
import SectionHeader from './SectionHeader';

const rules = [
  {
    title: 'In & Out Timing',
    description: 'Students must follow the approved entry and exit timings.',
    icon: Clock,
    iconColor: 'text-purple-600',
    iconBg: 'bg-purple-50',
    rightText: '7 AM - 7 PM',
    rightTextColor: 'text-gray-500',
  },
  {
    title: 'Quiet Hours',
    description: 'Students must maintain silence after the designated quiet hours.',
    icon: VolumeX,
    iconColor: 'text-orange-500',
    iconBg: 'bg-orange-50',
    rightText: 'After 10 PM',
    rightTextColor: 'text-orange-500',
  },
  {
    title: 'No Smoking',
    description: 'Smoking and tobacco use are strictly prohibited inside the hostel.',
    icon: CigaretteOff,
    iconColor: 'text-red-600',
    iconBg: 'bg-red-50',
    rightText: 'Prohibited',
    rightTextColor: 'text-red-600',
  },
];

export default function RulesNotices() {
  return (
    <div className="bg-white border border-border-light rounded-2xl p-6 h-full flex flex-col shadow-xs">
      <SectionHeader title="Rules" className="mb-5" />

      <div className="flex flex-col gap-4 flex-1">
        {rules.map((rule, idx) => (
          <div
            key={idx}
            className={`flex gap-4 ${idx < rules.length - 1 ? 'border-b border-border-light/40 pb-4' : ''}`}
          >
            <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${rule.iconBg} ${rule.iconColor}`}>
              <rule.icon className="w-4 h-4" />
            </div>
            <div className="flex-1 flex justify-between items-start">
              <div className="pr-2">
                <h4 className="text-sm font-semibold text-gray-900 mb-0.5">{rule.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{rule.description}</p>
              </div>
              <span className={`text-xs font-bold whitespace-nowrap mt-0.5 ${rule.rightTextColor}`}>
                {rule.rightText}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

