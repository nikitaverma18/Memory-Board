import React from 'react';
import { StickyNote, Star, Bell, Users } from 'lucide-react';

interface StatsStripProps {
  total: number;
  important: number;
  reminders: number;
  members: number;
}

const stats = (total: number, important: number, reminders: number, members: number) => [
  {
    id: 'stat-total',
    label: 'Total Memories',
    value: total,
    icon: <StickyNote size={18} />,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    highlight: false,
    delay: 'stat-enter-1',
  },
  {
    id: 'stat-important',
    label: 'Important',
    value: important,
    icon: <Star size={18} />,
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
    highlight: important > 0,
    delay: 'stat-enter-2',
  },
  {
    id: 'stat-reminders',
    label: 'With Reminders',
    value: reminders,
    icon: <Bell size={18} />,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    highlight: false,
    delay: 'stat-enter-3',
  },
  {
    id: 'stat-members',
    label: 'Active Members',
    value: members,
    icon: <Users size={18} />,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    highlight: false,
    delay: 'stat-enter-4',
  },
];

export default function StatsStrip({ total, important, reminders, members }: StatsStripProps) {
  const items = stats(total, important, reminders, members);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {items.map((item) => (
        <div
          key={item.id}
          className={`stat-enter ${item.delay} bg-card rounded-2xl border p-4 flex items-center gap-3 shadow-card hover-lift transition-all duration-200 ${
            item.highlight ? 'border-yellow-200 bg-yellow-50/50' : 'border-border'
          }`}
        >
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${item.iconBg}`}>
            <span className={item.iconColor}>{item.icon}</span>
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-500 text-muted-foreground tracking-wide uppercase truncate">
              {item.label}
            </p>
            <p className="text-2xl font-700 text-foreground tabular-nums leading-tight">
              {item.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}