"use client";

import React from 'react';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const isHostel = pathname?.includes('/hostel');

  return (
    <header className="h-[88px] bg-white border-b border-border-light px-8 flex items-center justify-between shrink-0">
      <div className="flex items-center">
        {!isHostel && <h1 className="text-xl font-bold text-gray-900">Overview</h1>}
      </div>

      <div className="flex items-center gap-3">
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces"
          alt="Geo J Valluvancottu"
          className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100"
        />
        <div className="flex flex-col">
          <span className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
            {isHostel ? 'Student' : 'Hosteler'}
          </span>
          <span className="text-sm font-bold text-gray-900 leading-tight">Geo J Valluvancottu</span>
        </div>
      </div>
    </header>
  );
}

