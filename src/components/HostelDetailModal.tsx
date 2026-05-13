import React, { useState } from 'react';
import { X, Building, CheckCircle2, Calendar, Bed, Users, User, Mail } from 'lucide-react';
import { type RoomOption } from './HostelCard';

interface HostelDetailModalProps {
  hostel: {
    id: string;
    name: string;
    block: string;
    genderType: string;
    availableText: string;
    rentAmount: string;
    rentPeriod: string;
    messAmount: string;
    messPeriod: string;
    amenities: string[];
    imageUrl: string;
    selectedOption: string;
    options: RoomOption[];
  };
  onClose: () => void;
  onApply?: () => void;
}

const defaultThumbs = [
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=200&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=200&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=200&auto=format&fit=crop&q=60',
];

export default function HostelDetailModal({ hostel, onClose, onApply }: HostelDetailModalProps) {
  const [activeTab, setActiveTab] = useState('Overview');

  // Find currently active option configuration to compute dynamic availability & occupancy strings
  const selectedOpt = hostel.options.find((o) => o.type === hostel.selectedOption) || hostel.options[0];
  const currentAvailableText = selectedOpt?.availableText || hostel.availableText;
  const selectedSharingString = selectedOpt?.sharing || '3 Sharing';

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Modal Card Box */}
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto p-6 md:p-8 flex flex-col gap-6 shadow-2xl relative box-border m-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Close outline circular button matching Image 4 */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer shrink-0 z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Upper Layout: Gallery + Specific configuration highlights */}
        <div className="flex flex-col md:flex-row gap-6 items-stretch pt-2">
          {/* Left Gallery: 3 thumbnails column + Main preview image */}
          <div className="flex gap-3 h-[230px] shrink-0 justify-center">
            <div className="flex flex-col gap-2.5 justify-between w-[70px] h-full shrink-0">
              <img src={defaultThumbs[0]} alt="thumb 1" className="w-full h-[70px] rounded-xl object-cover shadow-2xs" />
              <img src={defaultThumbs[1]} alt="thumb 2" className="w-full h-[70px] rounded-xl object-cover shadow-2xs" />
              <img src={defaultThumbs[2]} alt="thumb 3" className="w-full h-[70px] rounded-xl object-cover shadow-2xs" />
            </div>
            <img src={hostel.imageUrl} alt={hostel.name} className="w-[240px] sm:w-[260px] h-full rounded-2xl object-cover shrink-0 shadow-2xs" />
          </div>

          {/* Right Info Container */}
          <div className="flex-1 flex flex-col justify-between min-w-0 py-0.5">
            <div>
              <h2 className="text-xl font-bold text-gray-900 leading-tight mb-2 pr-10">{hostel.name}</h2>
              
              {/* Purple navigation tags matching Image 4 */}
              <div className="flex items-center gap-3 text-xs font-semibold text-purple-600 mb-4 tracking-tight">
                <span className="flex items-center gap-1">
                  <Building className="w-3.5 h-3.5" />
                  {hostel.block}
                </span>
                <span>• {hostel.selectedOption}</span>
                <span>• {selectedSharingString}</span>
              </div>

              {/* Pricing Box exactly corresponding to card system tokens */}
              <div className="bg-transparent border border-purple-100 rounded-xl p-3 flex justify-around items-center mb-3">
                <div className="text-left flex-1 pl-2">
                  <span className="text-[11px] text-gray-500 block font-normal mb-0.5">Hostel Rent</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-base font-bold text-purple-700">{hostel.rentAmount}</span>
                    <span className="text-xs font-normal text-purple-600">{hostel.rentPeriod}</span>
                  </div>
                </div>
                <div className="w-px h-8 bg-purple-200/60 shrink-0"></div>
                <div className="text-left flex-1 pl-4">
                  <span className="text-[11px] text-gray-500 block font-normal mb-0.5">Mess Fee</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-base font-bold text-purple-700">{hostel.messAmount}</span>
                    <span className="text-xs font-normal text-purple-600">{hostel.messPeriod}</span>
                  </div>
                </div>
              </div>

              {/* Availability tag */}
              <div className="flex items-center gap-1 text-brand-green text-[11px] font-medium mb-4">
                <CheckCircle2 className="w-3.5 h-3.5 stroke-[2]" />
                {currentAvailableText}
              </div>
            </div>

            {/* Full width Solid Purple CTA Button matching Image 4 */}
            <button
              onClick={onApply}
              className="w-full bg-purple-600 text-white rounded-xl py-2.5 text-xs font-bold hover:bg-purple-700 transition-colors cursor-pointer flex items-center justify-center gap-1 mt-auto shadow-xs"
            >
              Apply →
            </button>
          </div>
        </div>

        {/* Middle Navigation Tabs row */}
        <div className="flex gap-8 border-b border-gray-100 mt-2">
          {['Overview', 'Room', 'Amenities', 'Rules'].map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-medium relative transition-colors cursor-pointer ${
                  isActive ? 'text-gray-900 font-bold' : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                {tab}
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600 rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Lower Tab Content Container */}
        <div className="border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row gap-6">
          {activeTab === 'Overview' ? (
            <>
              {/* Left Column: About & Best For block */}
              <div className="flex-1 flex flex-col justify-between min-w-0">
                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-2">About This Hostel</h4>
                  <p className="text-xs text-gray-600 leading-relaxed mb-5">
                    {hostel.name} offers a safe and comfortable living environment for students during the academic year, designed with essential facilities, structured living, and a supportive residential experience.
                  </p>
                </div>

                {/* Best For Box matching Image 4 */}
                <div className="bg-purple-50/40 rounded-xl p-4 border border-purple-100/40">
                  <span className="text-xs font-bold text-purple-600 block mb-2.5">Best For</span>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-purple-600 flex items-center justify-center text-white text-[8px] font-bold shrink-0">✓</div>
                      <span className="text-xs text-gray-700 font-medium">Undergraduate Students</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-purple-600 flex items-center justify-center text-white text-[8px] font-bold shrink-0">✓</div>
                      <span className="text-xs text-gray-700 font-medium">Shared Living Preference</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-purple-600 flex items-center justify-center text-white text-[8px] font-bold shrink-0">✓</div>
                      <span className="text-xs text-gray-700 font-medium">Budget Friendly Accommodation</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Middle vertical line separator */}
              <div className="w-px bg-gray-200 shrink-0 hidden md:block self-stretch"></div>

              {/* Right Column: Quick Details & Contact Details */}
              <div className="w-full md:w-[280px] shrink-0 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-3">Quick Details</h4>
                  <div className="flex flex-col gap-2.5">
                    <div className="grid grid-cols-[100px_1fr] items-center text-xs">
                      <span className="text-gray-500 flex items-center gap-1.5 font-normal">
                        <Building className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                        Hostel Type
                      </span>
                      <span className="text-gray-800 font-medium">{hostel.genderType === 'Men' ? 'Boys Hostel' : hostel.genderType === 'Women' ? 'Girls Hostel' : 'Co-ed Hostel'}</span>
                    </div>
                    <div className="grid grid-cols-[100px_1fr] items-center text-xs">
                      <span className="text-gray-500 flex items-center gap-1.5 font-normal">
                        <Calendar className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                        Duration
                      </span>
                      <span className="text-gray-800 font-medium">1 Academic Year</span>
                    </div>
                    <div className="grid grid-cols-[100px_1fr] items-center text-xs">
                      <span className="text-gray-500 flex items-center gap-1.5 font-normal">
                        <Bed className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                        Room Type
                      </span>
                      <span className="text-gray-800 font-medium">{hostel.selectedOption} Sharing</span>
                    </div>
                    <div className="grid grid-cols-[100px_1fr] items-center text-xs">
                      <span className="text-gray-500 flex items-center gap-1.5 font-normal">
                        <Users className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                        Occupancy
                      </span>
                      <span className="text-gray-800 font-medium">{selectedSharingString.replace('Sharing', 'Students')}</span>
                    </div>
                  </div>
                </div>

                <div className="border-b border-gray-100 my-4"></div>

                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-3">Contact Details</h4>
                  <div className="flex flex-col gap-2.5">
                    <div className="grid grid-cols-[80px_1fr] items-center text-xs">
                      <span className="text-gray-500 flex items-center gap-1.5 font-normal">
                        <User className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                        Warden
                      </span>
                      <span className="text-gray-800 font-medium">+91 9747287936</span>
                    </div>
                    <div className="grid grid-cols-[80px_1fr] items-center text-xs">
                      <span className="text-gray-500 flex items-center gap-1.5 font-normal">
                        <Mail className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                        Email
                      </span>
                      <span className="text-gray-800 font-medium truncate">warden.{hostel.id}@sjcet.palai.in</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="py-8 text-center text-xs text-gray-400 w-full">
              Detailed {activeTab.toLowerCase()} configuration and guidelines will be populated here.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
