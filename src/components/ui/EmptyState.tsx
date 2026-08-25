import React from 'react';
import { StickyNote, Plus } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function EmptyState({
  title = 'Your memory board is empty.',
  description = "Add something you don't want to forget.",
  actionLabel = 'Add Your First Memory',
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center slide-up">
      <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-5">
        <StickyNote size={28} className="text-primary" />
      </div>
      <h3 className="text-lg font-600 text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-xs mb-6">{description}</p>
      {onAction && (
        <button
          onClick={onAction}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-600 hover:bg-primary/90 transition-all duration-150 active:scale-95 shadow-note"
        >
          <Plus size={16} />
          {actionLabel}
        </button>
      )}
    </div>
  );
}