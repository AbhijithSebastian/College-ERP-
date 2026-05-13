"use client";

import React, { useState } from 'react';
import HostelCard from '@/components/HostelCard';
import HostelDetailModal from '@/components/HostelDetailModal';

const initialHostels = [
  {
    id: 'alphonsa',
    name: "St. Alphonsa's Boy's Hostel",
    block: 'Block C',
    genderType: 'Men',
    availableText: '8 rooms available',
    rentAmount: '₹24,999',
    rentPeriod: '/ year',
    messAmount: '₹3,499',
    messPeriod: '/ month',
    amenities: ['Wifi', 'Mess', 'Security', 'Laundry'],
    imageUrl: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=500&auto=format&fit=crop&q=60',
    selectedOption: 'Triple',
    options: [
      { type: 'Double', sharing: '2 Sharing', availableText: '5 rooms available' },
      { type: 'Triple', sharing: '3 Sharing', availableText: '8 rooms available' },
      { type: 'Quad', sharing: '4 Sharing', availableText: '2 rooms available' },
    ],
  },
  {
    id: 'joseph',
    name: "St. Joseph's Girls Hostel",
    block: 'Block A',
    genderType: 'Women',
    availableText: '12 rooms available',
    rentAmount: '₹29,999',
    rentPeriod: '/ year',
    messAmount: '₹3,999',
    messPeriod: '/ month',
    amenities: ['Wifi', 'Mess', 'Security', 'Gym'],
    imageUrl: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=500&auto=format&fit=crop&q=60',
    selectedOption: 'Double',
    options: [
      { type: 'Single', sharing: '1 Sharing', availableText: '3 rooms available' },
      { type: 'Double', sharing: '2 Sharing', availableText: '12 rooms available' },
      { type: 'Triple', sharing: '3 Sharing', availableText: '6 rooms available' },
    ],
  },
  {
    id: 'sacred',
    name: 'Sacred Heart Hostel',
    block: 'Block B',
    genderType: 'Co-ed',
    availableText: '15 rooms available',
    rentAmount: '₹22,499',
    rentPeriod: '/ year',
    messAmount: '₹3,200',
    messPeriod: '/ month',
    amenities: ['Wifi', 'Mess', 'Security', 'Study Room'],
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500&auto=format&fit=crop&q=60',
    selectedOption: 'Triple',
    options: [
      { type: 'Double', sharing: '2 Sharing', availableText: '9 rooms available' },
      { type: 'Triple', sharing: '3 Sharing', availableText: '15 rooms available' },
      { type: 'Quad', sharing: '4 Sharing', availableText: '4 rooms available' },
    ],
  },
  {
    id: 'mary',
    name: "St. Mary's Hostel",
    block: 'Block D',
    genderType: 'Women',
    availableText: '10 rooms available',
    rentAmount: '₹27,999',
    rentPeriod: '/ year',
    messAmount: '₹3,750',
    messPeriod: '/ month',
    amenities: ['Wifi', 'Mess', 'Security', 'Common Room'],
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?w=500&auto=format&fit=crop&q=60',
    selectedOption: 'Double',
    options: [
      { type: 'Single', sharing: '1 Sharing', availableText: '1 room available' },
      { type: 'Double', sharing: '2 Sharing', availableText: '10 rooms available' },
      { type: 'Triple', sharing: '3 Sharing', availableText: '7 rooms available' },
    ],
  },
];

export default function HostelPage() {
  const [hostels, setHostels] = useState(initialHostels);
  const [selectedHostelForDetails, setSelectedHostelForDetails] = useState<typeof initialHostels[0] | null>(null);

  const handleSelectOption = (hostelId: string, optionType: string) => {
    setHostels((prev) =>
      prev.map((h) => (h.id === hostelId ? { ...h, selectedOption: optionType } : h))
    );
    // If the modal is currently open for this hostel, update its selected option in real-time as well
    if (selectedHostelForDetails?.id === hostelId) {
      setSelectedHostelForDetails((prev) => prev ? { ...prev, selectedOption: optionType } : null);
    }
  };

  return (
    <div className="flex flex-col gap-6 pb-12">
      {/* Page Heading matching Image 3 */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 leading-tight">Choose Your Hostel</h1>
        <p className="text-sm text-gray-500 mt-1">Choose your hostel based on your needs</p>
      </div>

      {/* Grid of Hostel Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {hostels.map((hostel) => (
          <HostelCard
            key={hostel.id}
            name={hostel.name}
            block={hostel.block}
            genderType={hostel.genderType}
            options={hostel.options.map((opt) => ({
              ...opt,
              selected: opt.type === hostel.selectedOption,
            }))}
            availableText={hostel.availableText}
            rentAmount={hostel.rentAmount}
            rentPeriod={hostel.rentPeriod}
            messAmount={hostel.messAmount}
            messPeriod={hostel.messPeriod}
            amenities={hostel.amenities}
            imageUrl={hostel.imageUrl}
            onSelectOption={(type) => handleSelectOption(hostel.id, type)}
            onViewDetails={() => setSelectedHostelForDetails(hostel)}
            onApply={() => alert(`Applying for ${hostel.name} - ${hostel.selectedOption}`)}
          />
        ))}
      </div>

      {/* View Details Overlay Modal matching Image 4 */}
      {selectedHostelForDetails && (
        <HostelDetailModal
          hostel={selectedHostelForDetails}
          onClose={() => setSelectedHostelForDetails(null)}
          onApply={() => {
            alert(`Successfully Applied for ${selectedHostelForDetails.name} - ${selectedHostelForDetails.selectedOption}`);
            setSelectedHostelForDetails(null);
          }}
        />
      )}
    </div>
  );
}
