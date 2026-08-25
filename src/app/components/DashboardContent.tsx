'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Plus, Pin } from 'lucide-react';
import { toast } from 'sonner';
import { INITIAL_MEMORIES, BOARD_MEMBERS, type Memory, type Category, type NoteColor } from '../../data/mockData';
import StatsStrip from './StatsStrip';
import FilterBar from './FilterBar';
import MemoryGrid from './MemoryGrid';
import AddMemoryModal from './AddMemoryModal';
import EmptyState from '../../components/ui/EmptyState';
import ConfirmModal from '../../components/ui/ConfirmModal';
import GuideCharacter, { type GuideContext } from './GuideCharacter';

export type SortOption = 'newest' | 'oldest' | 'important' | 'reminder';

export default function DashboardContent() {
  const [memories, setMemories] = useState<Memory[]>(INITIAL_MEMORIES);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editMemory, setEditMemory] = useState<Memory | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [showImportantOnly, setShowImportantOnly] = useState(false);
  const [showWithReminders, setShowWithReminders] = useState(false);
  const [guideContext, setGuideContext] = useState<GuideContext>('welcome');
  const [newMemoryId, setNewMemoryId] = useState<string | null>(null);
  const [pageVisible, setPageVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setPageVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  // Update guide context based on state
  useEffect(() => {
    if (searchQuery.trim()) {
      setGuideContext('search');
    } else if (addModalOpen) {
      setGuideContext('add-memory');
    } else {
      setGuideContext('idle');
    }
  }, [searchQuery, addModalOpen]);

  const filteredMemories = useMemo(() => {
    let result = memories.filter((m) => !m.isArchived);

    if (activeCategory !== 'All' && activeCategory !== 'Archived') {
      if (activeCategory === 'Important') {
        result = result.filter((m) => m.isImportant);
      } else {
        result = result.filter((m) => m.category === activeCategory);
      }
    }

    if (showImportantOnly) result = result.filter((m) => m.isImportant);
    if (showWithReminders) result = result.filter((m) => m.reminder !== null);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q)
      );
    }

    result = [...result].sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortBy === 'oldest') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sortBy === 'important') return (b.isImportant ? 1 : 0) - (a.isImportant ? 1 : 0);
      if (sortBy === 'reminder') {
        const aR = a.reminder ? new Date(a.reminder).getTime() : Infinity;
        const bR = b.reminder ? new Date(b.reminder).getTime() : Infinity;
        return aR - bR;
      }
      return 0;
    });

    return result;
  }, [memories, activeCategory, showImportantOnly, showWithReminders, searchQuery, sortBy]);

  const handleToggleStar = (id: string) => {
    setMemories((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, isImportant: !m.isImportant } : m
      )
    );
  };

  const handleDelete = (id: string) => {
    setDeleteTarget(id);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setMemories((prev) => prev.filter((m) => m.id !== deleteTarget));
    setDeleteTarget(null);
    setGuideContext('deleted');
    setTimeout(() => setGuideContext('idle'), 3000);
    toast.success('Memory deleted', {
      description: 'The memory has been removed from your board.',
    });
  };

  const handleSaveMemory = (data: Omit<Memory, 'id' | 'createdAt' | 'updatedAt' | 'createdBy' | 'isArchived'>) => {
    if (editMemory) {
      setMemories((prev) =>
        prev.map((m) =>
          m.id === editMemory.id
            ? { ...m, ...data, updatedAt: new Date().toISOString() }
            : m
        )
      );
      setEditMemory(null);
      toast.success('Memory updated', { description: `"${data.title}" has been saved.` });
    } else {
      const newId = `memory-${Date.now()}`;
      const newMemory: Memory = {
        id: newId,
        ...data,
        isArchived: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: 'member-001',
      };
      setMemories((prev) => [newMemory, ...prev]);
      setNewMemoryId(newId);
      setTimeout(() => setNewMemoryId(null), 2000);
      setGuideContext('saved');
      setTimeout(() => setGuideContext('idle'), 4000);
      toast.success('Memory added!', { description: `"${data.title}" is now on your board.` });
    }
    setAddModalOpen(false);
  };

  const handleEdit = (memory: Memory) => {
    setEditMemory(memory);
    setAddModalOpen(true);
  };

  const handleArchive = (id: string) => {
    setMemories((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isArchived: true } : m))
    );
    toast.success('Memory archived');
  };

  const importantCount = memories.filter((m) => m.isImportant && !m.isArchived).length;
  const reminderCount = memories.filter((m) => m.reminder && !m.isArchived).length;
  const totalCount = memories.filter((m) => !m.isArchived).length;

  const handleOpenAdd = () => {
    setEditMemory(null);
    setAddModalOpen(true);
    setGuideContext('add-memory');
  };

  return (
    <div
      className={`space-y-6 transition-all duration-500 ${
        pageVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      {/* Welcome header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 header-enter">
        <div>
          <h2 className="text-2xl font-700 text-foreground">
            What do you want to remember today?
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {totalCount} {totalCount === 1 ? 'memory' : 'memories'} on your board ·{' '}
            <span className="text-primary font-500">{importantCount} important</span>
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-600 hover:bg-primary/90 transition-all duration-200 active:scale-95 shadow-note hover:shadow-note-hover whitespace-nowrap self-start sm:self-auto hover-lift btn-bounce"
        >
          <Plus size={18} />
          Add Memory
        </button>
      </div>

      {/* Stats strip */}
      <StatsStrip
        total={totalCount}
        important={importantCount}
        reminders={reminderCount}
        members={BOARD_MEMBERS.length}
      />

      {/* Filter bar */}
      <div className="filter-enter">
        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          showImportantOnly={showImportantOnly}
          onToggleImportant={() => setShowImportantOnly((p) => !p)}
          showWithReminders={showWithReminders}
          onToggleReminders={() => setShowWithReminders((p) => !p)}
          resultCount={filteredMemories.length}
        />
      </div>

      {/* ===== CORK NOTICE BOARD ===== */}
      {filteredMemories.length === 0 ? (
        <EmptyState
          title={searchQuery ? 'No memories match your search.' : 'Your memory board is empty.'}
          description={
            searchQuery
              ? `No results for "${searchQuery}". Try a different keyword.`
              : "Add something you don't want to forget."
          }
          actionLabel="Add Your First Memory"
          onAction={handleOpenAdd}
        />
      ) : (
        <div className="cork-frame p-3 sm:p-4">
          {/* Board label */}
          <div className="flex items-center justify-between mb-3 px-1">
            <div className="flex items-center gap-2">
              <Pin size={14} className="text-amber-200/80" />
              <span className="text-[11px] font-600 tracking-widest uppercase text-amber-200/70">
                Memory Board
              </span>
            </div>
            <span className="text-[11px] text-amber-200/50 tabular-nums">
              {filteredMemories.length} {filteredMemories.length === 1 ? 'note' : 'notes'} pinned
            </span>
          </div>

          {/* Cork surface */}
          <div className="cork-board p-4 sm:p-6 min-h-[300px]">
            <MemoryGrid
              memories={filteredMemories}
              members={BOARD_MEMBERS}
              onToggleStar={handleToggleStar}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onArchive={handleArchive}
              newMemoryId={newMemoryId}
            />
          </div>
        </div>
      )}

      {/* Add / Edit modal */}
      <AddMemoryModal
        isOpen={addModalOpen}
        editMemory={editMemory}
        onClose={() => { setAddModalOpen(false); setEditMemory(null); }}
        onSave={handleSaveMemory}
      />

      {/* Delete confirmation */}
      <ConfirmModal
        isOpen={deleteTarget !== null}
        title="Delete this memory?"
        message="This memory will be permanently removed from your board. This cannot be undone."
        confirmLabel="Delete Memory"
        cancelLabel="Keep It"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
        variant="danger"
      />

      {/* Guide character */}
      <GuideCharacter
        context={guideContext}
        memoryCount={totalCount}
        onAddMemory={handleOpenAdd}
      />
    </div>
  );
}