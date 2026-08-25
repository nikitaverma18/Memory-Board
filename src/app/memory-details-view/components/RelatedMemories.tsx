import React from 'react';
import Link from 'next/link';
import type { Memory } from '../../../data/mockData';
import { NOTE_COLOR_MAP } from '../../../data/mockData';
import Badge from '../../../components/ui/Badge';
import { Star, Bell } from 'lucide-react';

interface RelatedMemoriesProps {
  currentMemory: Memory;
  allMemories: Memory[];
}

function formatDate(iso: string) {
  const d = new Date(iso);
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[d.getMonth()]} ${d.getDate()}`;
}

export default function RelatedMemories({ currentMemory, allMemories }: RelatedMemoriesProps) {
  const related = allMemories
    .filter((m) => m.id !== currentMemory.id && m.category === currentMemory.category && !m.isArchived)
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <div>
      <h3 className="text-base font-600 text-foreground mb-3">
        More in {currentMemory.category}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {related.map((memory) => {
          const noteClass = NOTE_COLOR_MAP[memory.color];
          return (
            <Link
              key={memory.id}
              href={`/memory-detail-view?id=${memory.id}`}
              className={`rounded-2xl border p-4 shadow-note hover:shadow-note-hover transition-all duration-200 group note-fold block ${noteClass}`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <p className="font-600 text-[13px] text-foreground line-clamp-2 flex-1 group-hover:underline">
                  {memory.title}
                </p>
                {memory.isImportant && (
                  <Star size={12} className="text-yellow-500 flex-shrink-0 mt-0.5" fill="currentColor" />
                )}
              </div>
              <p className="text-[12px] text-foreground/60 line-clamp-2 mb-3">
                {memory.description}
              </p>
              <div className="flex items-center justify-between">
                <Badge label={memory.category} />
                {memory.reminder && <Bell size={11} className="text-blue-500" />}
              </div>
              <p className="text-[11px] text-muted-foreground mt-2 tabular-nums">
                {formatDate(memory.createdAt)}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}