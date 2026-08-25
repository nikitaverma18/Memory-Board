'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Star, Bell, Edit2, Trash2, MoreHorizontal, Archive } from 'lucide-react';
import type { Memory, BoardMember } from '../../data/mockData';
import { NOTE_COLOR_MAP } from '../../data/mockData';
import Badge from '../../components/ui/Badge';

interface MemoryCardProps {
  memory: Memory;
  creator?: BoardMember;
  onToggleStar: (id: string) => void;
  onEdit: (memory: Memory) => void;
  onDelete: (id: string) => void;
  onArchive: (id: string) => void;
  index?: number;
  isNew?: boolean;
}

function formatDate(iso: string) {
  const d = new Date(iso);
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

function formatReminder(iso: string) {
  const d = new Date(iso);
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const h = d.getHours();
  const m = d.getMinutes().toString().padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${months[d.getMonth()]} ${d.getDate()} · ${hour}:${m} ${ampm}`;
}

const MEMBER_COLORS: Record<string, string> = {
  'member-001': '#f59e0b',
  'member-002': '#3b82f6',
  'member-003': '#10b981',
};

// Deterministic rotation based on memory id
function getRotation(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = ((hash << 5) - hash) + id.charCodeAt(i);
    hash |= 0;
  }
  // Range: -4 to +4 degrees
  return ((Math.abs(hash) % 9) - 4) * 0.8;
}

// Deterministic pin type
function getPinType(id: string): 'pin' | 'tape' {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = ((hash << 5) - hash) + id.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash) % 3 === 0 ? 'tape' : 'pin';
}

// Pin colors
const PIN_COLORS = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
function getPinColor(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = ((hash << 5) - hash) + id.charCodeAt(i);
    hash |= 0;
  }
  return PIN_COLORS[Math.abs(hash) % PIN_COLORS.length];
}

const DELAY_CLASSES = [
  '',
  'note-enter-delay-1',
  'note-enter-delay-2',
  'note-enter-delay-3',
  'note-enter-delay-4',
  'note-enter-delay-5',
  'note-enter-delay-6',
  'note-enter-delay-7',
  'note-enter-delay-8',
];

export default function MemoryCard({
  memory,
  creator,
  onToggleStar,
  onEdit,
  onDelete,
  onArchive,
  index = 0,
  isNew = false,
}: MemoryCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [entered, setEntered] = useState(false);
  const [justAdded, setJustAdded] = useState(isNew);
  const noteClass = NOTE_COLOR_MAP[memory.color];
  const rotation = getRotation(memory.id);
  const pinType = getPinType(memory.id);
  const pinColor = getPinColor(memory.id);
  const delayClass = DELAY_CLASSES[Math.min(index, 8)];

  useEffect(() => {
    // Trigger entrance animation
    const t = setTimeout(() => setEntered(true), 50);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (justAdded) {
      const t = setTimeout(() => setJustAdded(false), 1000);
      return () => clearTimeout(t);
    }
  }, [justAdded]);

  const noteStyle: React.CSSProperties = {
    '--note-rotation': `${rotation}deg`,
    transform: `rotate(${rotation}deg)`,
    minHeight: '160px',
  } as React.CSSProperties;

  return (
    <div
      className={`relative sticky-note-board note-fold ${noteClass} rounded-2xl border p-4 flex flex-col gap-3 ${
        entered ? `note-enter ${delayClass}` : 'opacity-0'
      } ${justAdded ? 'ring-2 ring-primary/40' : ''}`}
      style={noteStyle}
    >
      {/* Pin or tape attachment */}
      {pinType === 'pin' ? (
        <div
          className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full z-10 flex-shrink-0"
          style={{
            background: `radial-gradient(circle at 35% 35%, ${pinColor}dd, ${pinColor})`,
            boxShadow: `0 2px 6px rgba(0,0,0,0.35), inset 0 1px 2px rgba(255,255,255,0.3)`,
          }}
        >
          <div
            className="absolute bottom-[-7px] left-1/2 -translate-x-1/2 w-[2px] h-[7px] rounded-b"
            style={{ background: 'linear-gradient(to bottom, #888, #555)' }}
          />
        </div>
      ) : (
        <div
          className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-4 rounded-sm z-10"
          style={{
            background: 'rgba(255, 255, 200, 0.65)',
            border: '1px solid rgba(200, 200, 100, 0.5)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
          }}
        />
      )}

      {/* Top row: title + star */}
      <div className="flex items-start justify-between gap-2 mt-1">
        <Link
          href={`/memory-detail-view?id=${memory.id}`}
          className="font-600 text-[14px] text-foreground leading-snug hover:underline line-clamp-2 flex-1"
        >
          {memory.title}
        </Link>
        <button
          onClick={() => onToggleStar(memory.id)}
          title={memory.isImportant ? 'Remove from important' : 'Mark as important'}
          className={`flex-shrink-0 p-1 rounded-lg transition-all duration-150 active:scale-90 ${
            memory.isImportant
              ? 'text-yellow-500 hover:text-yellow-600' :'text-muted-foreground/40 hover:text-yellow-400 opacity-0 group-hover:opacity-100'
          }`}
        >
          <Star size={15} fill={memory.isImportant ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Description */}
      <p className="text-[13px] text-foreground/70 leading-relaxed line-clamp-3 flex-1">
        {memory.description}
      </p>

      {/* Reminder */}
      {memory.reminder && (
        <div className="flex items-center gap-1.5 text-[11px] text-blue-600 font-500">
          <Bell size={11} />
          <span>{formatReminder(memory.reminder)}</span>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-black/5">
        <div className="flex items-center gap-2">
          <Badge label={memory.category} />
          {creator && (
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-700 text-white flex-shrink-0"
              style={{ backgroundColor: MEMBER_COLORS[creator.id] ?? '#94a3b8' }}
              title={creator.name}
            >
              {creator.avatar}
            </div>
          )}
        </div>
        <span className="text-[11px] text-muted-foreground tabular-nums">
          {formatDate(memory.createdAt)}
        </span>
      </div>

      {/* Hover actions */}
      <div className="absolute top-3 right-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200">
        <button
          onClick={() => onEdit(memory)}
          title="Edit memory"
          className="p-1.5 rounded-lg bg-white/70 hover:bg-white text-muted-foreground hover:text-foreground transition-colors shadow-sm"
        >
          <Edit2 size={13} />
        </button>

        {/* Three-dot menu */}
        <div className="relative">
          <button
            onClick={(e) => { e.stopPropagation(); setMenuOpen((p) => !p); }}
            title="More options"
            className="p-1.5 rounded-lg bg-white/70 hover:bg-white text-muted-foreground hover:text-foreground transition-colors shadow-sm"
          >
            <MoreHorizontal size={13} />
          </button>
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-20" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 top-full mt-1 w-36 bg-card border border-border rounded-xl shadow-modal z-30 overflow-hidden scale-in">
                <button
                  onClick={() => { onEdit(memory); setMenuOpen(false); }}
                  className="w-full flex items-center gap-2 px-3 py-2.5 text-xs text-foreground hover:bg-muted transition-colors"
                >
                  <Edit2 size={13} />
                  Edit
                </button>
                <button
                  onClick={() => { onArchive(memory.id); setMenuOpen(false); }}
                  className="w-full flex items-center gap-2 px-3 py-2.5 text-xs text-foreground hover:bg-muted transition-colors"
                >
                  <Archive size={13} />
                  Archive
                </button>
                <button
                  onClick={() => { onDelete(memory.id); setMenuOpen(false); }}
                  className="w-full flex items-center gap-2 px-3 py-2.5 text-xs text-red-600 hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={13} />
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}