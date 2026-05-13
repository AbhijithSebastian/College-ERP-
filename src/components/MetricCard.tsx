"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface MetricCardProps {
  title: string;
  value: string;
  subtitle: string;
  valueColorClass?: string;
  progress?: number;
  progressColorClass?: string;
  className?: string;
}

export default function MetricCard({
  title,
  value,
  subtitle,
  valueColorClass = 'text-gray-900',
  progress,
  progressColorClass = 'bg-brand-green',
  className,
}: MetricCardProps) {
  return (
    <div
      className={cn(
        'bg-white border border-border-light rounded-2xl p-5 flex flex-col justify-between shadow-xs',
        className
      )}
    >
      <div>
        <h3 className="text-sm font-medium text-gray-800 mb-2">{title}</h3>
        <div className={cn('text-2xl font-bold', valueColorClass)}>{value}</div>
      </div>

      <div className="mt-3">
        {progress !== undefined && (
          <div className="w-full h-1.5 bg-gray-100 rounded-full mb-2 overflow-hidden">
            <div
              className={cn('h-full rounded-full', progressColorClass)}
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
        <p className="text-xs text-gray-500">{subtitle}</p>
      </div>
    </div>
  );
}

