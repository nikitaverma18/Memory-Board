import React from 'react';

export function MemoryCardSkeleton() {
  return (
    <div className="bg-card rounded-2xl border border-border p-4 animate-pulse">
      <div className="flex items-start justify-between mb-3">
        <div className="h-4 bg-muted rounded-md w-3/4" />
        <div className="w-5 h-5 bg-muted rounded-full" />
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-3 bg-muted rounded-md w-full" />
        <div className="h-3 bg-muted rounded-md w-5/6" />
        <div className="h-3 bg-muted rounded-md w-4/6" />
      </div>
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-border/50">
        <div className="h-5 w-16 bg-muted rounded-full" />
        <div className="h-3 w-20 bg-muted rounded-md" />
      </div>
    </div>
  );
}

export function StatsCardSkeleton() {
  return (
    <div className="bg-card rounded-2xl border border-border p-5 animate-pulse">
      <div className="flex items-center justify-between mb-3">
        <div className="h-3 w-24 bg-muted rounded-md" />
        <div className="w-8 h-8 bg-muted rounded-xl" />
      </div>
      <div className="h-8 w-12 bg-muted rounded-md" />
    </div>
  );
}