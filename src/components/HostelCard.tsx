import React from 'react';
import { Building, Users, CheckCircle2, Info, Layout } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface RoomOption {
  type: string;
  sharing: string;
  availableText?: string;
  selected?: boolean;
}

interface HostelCardProps {
  name: string;
  block: string;
  genderType: string;
  options: RoomOption[];
  availableText: string;
  rentAmount: string;
  rentPeriod: string;
  messAmount: string;
  messPeriod: string;
  amenities: string[];
  imageUrl: string;
  onSelectOption?: (type: string) => void;
  onViewDetails?: () => void;
  onApply?: () => void;
}

export default function HostelCard({
  name,
  block,
  genderType,
  options,
  availableText,
  rentAmount,
  rentPeriod,
  messAmount,
  messPeriod,
  amenities,
  imageUrl,
  onSelectOption,
  onViewDetails,
  onApply,
}: HostelCardProps) {
  // Find selected option to dynamically render its specific available count
  const selectedOpt = options.find((o) => o.selected);
  const currentAvailableText = selectedOpt?.availableText || availableText;

  return (
    <div className="bg-white border border-border-light rounded-3xl p-4.5 flex flex-col justify-between shadow-xs h-full box-border transition-all hover:shadow-sm">
      {/* Top Row: Thumbnail + Details wrapped in a stretch layout */}
      <div className="flex flex-col sm:flex-row gap-4.5 mb-3.5 items-stretch">
        {/* Thumbnail container stretching to match the exact height of the right column */}
        <div className="w-full sm:w-[175px] shrink-0 relative min-h-[210px]">
          <img
            src={imageUrl}
            alt={name}
            className="absolute inset-0 w-full h-full object-cover rounded-xl"
          />
        </div>

        {/* Content column on the right */}
        <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
          <div>
            {/* Header */}
            <h3 className="text-base font-bold text-gray-900 leading-tight mb-1.5">{name}</h3>
            
            {/* Sub Info matching Image 1 (smaller, line-art icon, normal text) */}
            <div className="flex items-center gap-3 text-[11px] font-medium text-gray-700 mb-3 tracking-tight">
              <span className="flex items-center gap-1">
                <Building className="w-3 h-3 text-gray-500 stroke-[1.5]" />
                {block}
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3 text-gray-500 stroke-[1.5]" />
                {genderType}
              </span>
            </div>

            {/* Room configuration boxes */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              {options.map((opt, idx) => (
                <div
                  key={idx}
                  onClick={() => onSelectOption?.(opt.type)}
                  className={cn(
                    'border rounded-xl py-2 px-1.5 relative cursor-pointer transition-all flex items-center justify-center gap-1.5 box-border min-h-[50px]',
                    opt.selected
                      ? 'bg-purple-50/40 border-purple-500 text-purple-600 shadow-2xs'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  )}
                >
                  {opt.selected && (
                    <div className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-purple-600 rounded-full flex items-center justify-center text-white text-[8px] font-bold shrink-0">
                      ✓
                    </div>
                  )}
                  <Layout className={cn('w-3.5 h-3.5 shrink-0', opt.selected ? 'text-purple-600' : 'text-gray-400')} />
                  <div className="flex flex-col text-left">
                    <span className="text-[11px] font-bold block leading-none">{opt.type}</span>
                    <span className={cn('text-[8px] font-medium block leading-tight mt-0.5', opt.selected ? 'text-purple-500' : 'text-gray-400')}>
                      {opt.sharing}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Dynamic Availability string */}
            <div className="flex items-center gap-1 text-brand-green text-[11px] font-medium mb-3">
              <CheckCircle2 className="w-3 h-3 stroke-[2]" />
              {currentAvailableText}
            </div>

            {/* Pricing Box matching Image 1 (soft border, standard labels) */}
            <div className="bg-transparent border border-purple-100 rounded-xl p-2.5 flex justify-around items-center mb-3">
              <div className="text-left flex-1 pl-2">
                <span className="text-[11px] text-gray-500 block font-normal mb-0.5">Hostel Rent</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-base font-bold text-purple-700">{rentAmount}</span>
                  <span className="text-xs font-normal text-purple-600">{rentPeriod}</span>
                </div>
              </div>
              <div className="w-px h-8 bg-purple-200/60 shrink-0"></div>
              <div className="text-left flex-1 pl-4">
                <span className="text-[11px] text-gray-500 block font-normal mb-0.5">Mess Fee</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-base font-bold text-purple-700">{messAmount}</span>
                  <span className="text-xs font-normal text-purple-600">{messPeriod}</span>
                </div>
              </div>
            </div>

            {/* Amenities string layout matching Image 1 exactly (smaller size) */}
            <div className="text-[10px] text-gray-500 font-normal flex items-center flex-wrap gap-1.5 leading-tight tracking-tight">
              <span>Amenities:</span>
              {amenities.map((item, i) => (
                <span key={i} className="text-gray-700 font-medium">• {item}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row spanning full width below thumbnail and content */}
      <div className="flex gap-3 pt-2 mt-auto border-t border-border-light/20">
        <button
          onClick={onViewDetails}
          className="flex items-center justify-center gap-1.5 border border-purple-200 text-purple-600 rounded-xl py-2.5 px-4 text-xs font-bold hover:bg-purple-50/50 transition-colors cursor-pointer w-[40%] box-border shrink-0"
        >
          <Info className="w-3.5 h-3.5 shrink-0" />
          View Details
        </button>
        <button
          onClick={onApply}
          className="flex items-center justify-center gap-1 bg-purple-600 text-white rounded-xl py-2.5 px-4 text-xs font-bold hover:bg-purple-700 transition-colors cursor-pointer flex-1 box-border"
        >
          Apply →
        </button>
      </div>
    </div>
  );
}
