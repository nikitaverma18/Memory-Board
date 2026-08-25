'use client';

import React, { useState } from 'react';
import { Search, Star, Bell, ChevronDown, SlidersHorizontal } from 'lucide-react';
import type { Category } from '../../data/mockData';
import type { SortOption } from './DashboardContent';

const FILTER_CATEGORIES: Category[] = ['All', 'Learning', 'Work', 'Personal', 'Ideas'];

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (v: string) => void;
  activeCategory: Category;
  onCategoryChange: (c: Category) => void;
  sortBy: SortOption;
  onSortChange: (s: SortOption) => void;
  showImportantOnly: boolean;
  onToggleImportant: () => void;
  showWithReminders: boolean;
  onToggleReminders: () => void;
  resultCount: number;
}

const SORT_LABELS: Record<SortOption, string> = {
  newest: 'Newest first',
  oldest: 'Oldest first',
  important: 'Important first',
  reminder: 'By reminder',
};

export default function FilterBar({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  showImportantOnly,
  onToggleImportant,
  showWithReminders,
  onToggleReminders,
  resultCount,
}: FilterBarProps) {
  const [sortOpen, setSortOpen] = useState(false);

  return (
    <div className="space-y-3">
      {/* Row 1: search + sort */}
      <div className="flex items-center gap-3 flex-wrap">
        {/* Search */}
        <div className="flex items-center gap-2 bg-card border border-border rounded-xl px-3 py-2 flex-1 min-w-48 max-w-sm">
          <Search size={15} className="text-muted-foreground flex-shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by title or description..."
            className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none flex-1 min-w-0"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="text-muted-foreground hover:text-foreground transition-colors text-xs"
            >
              ✕
            </button>
          )}
        </div>

        {/* Quick filters */}
        <button
          onClick={onToggleImportant}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-500 border transition-all duration-150 ${
            showImportantOnly
              ? 'bg-yellow-100 border-yellow-300 text-yellow-700' :'bg-card border-border text-muted-foreground hover:bg-muted'
          }`}
        >
          <Star size={13} />
          Important
        </button>

        <button
          onClick={onToggleReminders}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-500 border transition-all duration-150 ${
            showWithReminders
              ? 'bg-blue-100 border-blue-300 text-blue-700' :'bg-card border-border text-muted-foreground hover:bg-muted'
          }`}
        >
          <Bell size={13} />
          Has Reminder
        </button>

        {/* Sort dropdown */}
        <div className="relative ml-auto">
          <button
            onClick={() => setSortOpen((p) => !p)}
            className="flex items-center gap-2 px-3 py-2 bg-card border border-border rounded-xl text-xs font-500 text-foreground hover:bg-muted transition-colors"
          >
            <SlidersHorizontal size={13} className="text-muted-foreground" />
            {SORT_LABELS[sortBy]}
            <ChevronDown size={12} className="text-muted-foreground" />
          </button>
          {sortOpen && (
            <div className="absolute right-0 top-full mt-1 w-44 bg-card border border-border rounded-xl shadow-modal z-20 overflow-hidden scale-in">
              {(Object.entries(SORT_LABELS) as [SortOption, string][]).map(([key, label]) => (
                <button
                  key={`sort-${key}`}
                  onClick={() => { onSortChange(key); setSortOpen(false); }}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    sortBy === key
                      ? 'bg-primary/10 text-primary font-500' :'text-foreground hover:bg-muted'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          {sortOpen && (
            <div className="fixed inset-0 z-10" onClick={() => setSortOpen(false)} />
          )}
        </div>
      </div>

      {/* Row 2: category chips + result count */}
      <div className="flex items-center gap-2 flex-wrap">
        {FILTER_CATEGORIES.map((cat) => (
          <button
            key={`cat-${cat}`}
            onClick={() => onCategoryChange(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-500 transition-all duration-150 ${
              activeCategory === cat
                ? 'bg-primary text-white shadow-note'
                : 'bg-card border border-border text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
        <span className="ml-auto text-xs text-muted-foreground tabular-nums">
          {resultCount} {resultCount === 1 ? 'memory' : 'memories'}
        </span>
      </div>
    </div>
  );
}