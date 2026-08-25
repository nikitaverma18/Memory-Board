import React from 'react';
import { CATEGORY_COLORS } from '../../data/mockData';

interface BadgeProps {
  label: string;
  className?: string;
}

export default function Badge({ label, className = '' }: BadgeProps) {
  const colorClass = CATEGORY_COLORS[label] ?? 'bg-slate-100 text-slate-600';
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-600 tracking-wide ${colorClass} ${className}`}
    >
      {label}
    </span>
  );
}