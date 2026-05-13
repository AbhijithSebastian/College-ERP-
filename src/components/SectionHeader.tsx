import React from 'react';

interface SectionHeaderProps {
  title: string;
  showSeeAll?: boolean;
  onSeeAllClick?: () => void;
  className?: string;
}

export default function SectionHeader({
  title,
  showSeeAll = true,
  onSeeAllClick,
  className = 'mb-5',
}: SectionHeaderProps) {
  return (
    <div className={`flex justify-between items-center ${className}`}>
      <h2 className="text-base font-bold text-gray-900">{title}</h2>
      {showSeeAll && (
        <button
          onClick={onSeeAllClick}
          className="text-purple-600 text-xs font-bold hover:underline cursor-pointer"
        >
          See All
        </button>
      )}
    </div>
  );
}
