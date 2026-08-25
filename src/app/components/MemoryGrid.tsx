import React from 'react';
import type { Memory, BoardMember } from '../../data/mockData';
import MemoryCard from './MemoryCard';

interface MemoryGridProps {
  memories: Memory[];
  members: BoardMember[];
  onToggleStar: (id: string) => void;
  onEdit: (memory: Memory) => void;
  onDelete: (id: string) => void;
  onArchive: (id: string) => void;
  newMemoryId?: string | null;
}

export default function MemoryGrid({
  memories,
  members,
  onToggleStar,
  onEdit,
  onDelete,
  onArchive,
  newMemoryId,
}: MemoryGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-6 pt-4">
      {memories.map((memory, index) => {
        const creator = members.find((m) => m.id === memory.createdBy);
        return (
          <MemoryCard
            key={memory.id}
            memory={memory}
            creator={creator}
            onToggleStar={onToggleStar}
            onEdit={onEdit}
            onDelete={onDelete}
            onArchive={onArchive}
            index={index}
            isNew={memory.id === newMemoryId}
          />
        );
      })}
    </div>
  );
}