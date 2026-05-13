"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Building2,
  CalendarCheck,
  Wallet,
  History,
  DoorOpen,
  FileText,
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  ChevronLeft,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Overview', icon: LayoutDashboard, href: '/' },
  { name: 'Hostel', icon: Building2, href: '/hostel' },
  { name: 'Attendance', icon: CalendarCheck, href: '#' },
  { name: 'Fees', icon: Wallet, href: '#' },
  { name: 'Payment History', icon: History, href: '#' },
  { name: 'Vacate Requests', icon: DoorOpen, href: '#' },
  { name: 'Reports', icon: FileText, href: '#' },
  { name: 'Notices', icon: Bell, href: '#' },
];

const bottomItems = [
  { name: 'Settings', icon: Settings, href: '#' },
  { name: 'Help', icon: HelpCircle, href: '#' },
  { name: 'Logout', icon: LogOut, href: '#', textClass: 'text-red-600' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-border-light bg-white flex flex-col h-screen sticky top-0 shrink-0 relative">
      {/* Edge toggle tab like Image 1 */}
      <div className="absolute right-0 top-[100px] translate-x-[50%] w-4 h-6 bg-white border border-border-light rounded-full flex items-center justify-center text-gray-400 z-10 shadow-xs cursor-pointer">
        <ChevronLeft className="w-2.5 h-2.5" />
      </div>

      {/* Logo Area */}
      <div className="p-5 border-b border-border-light/60 flex items-center gap-3 h-[88px] box-border shrink-0">
        <div className="w-9 h-9 rounded-full border-2 border-brand-green flex items-center justify-center p-0.5 shrink-0 bg-white shadow-2xs">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-red-500 via-orange-500 to-brand-green flex items-center justify-center">
            <span className="text-[8px] font-bold text-white">SJ</span>
          </div>
        </div>
        <div className="flex flex-col tracking-tight">
          <span className="font-bold text-gray-900 text-[13px] leading-none mb-0.5">ST. JOSEPH&apos;S</span>
          <span className="text-[8px] text-gray-600 leading-tight block">COLLEGE OF ENGINEERING</span>
          <span className="text-[8px] text-gray-600 leading-tight block">AND TECHNOLOGY,</span>
          <span className="text-[8px] text-gray-600 leading-tight block font-medium">PALAI.</span>
          <span className="text-[7px] text-brand-green tracking-wider font-bold block mt-0.5">AUTONOMOUS</span>
        </div>
      </div>

      {/* Main Nav */}
      <div className="flex-1 overflow-y-auto py-5 flex flex-col gap-1 px-3">
        {navItems.map((item) => {
          const isActive = item.href === '/' ? pathname === '/' : pathname?.startsWith(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors',
                isActive
                  ? 'bg-purple-50/80 text-purple-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </Link>
          );
        })}
      </div>

      {/* Bottom Nav */}
      <div className="p-3 border-t border-border-light/60">
        <nav className="flex flex-col gap-1">
          {bottomItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-colors text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                item.textClass
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}

