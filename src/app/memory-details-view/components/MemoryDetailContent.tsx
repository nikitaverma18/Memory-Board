'use client';

import React, { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Star,
  Bell,
  Edit2,
  Trash2,
  Calendar,
  User,
  Tag,
  Palette,
  Clock,
  CheckCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import { INITIAL_MEMORIES, BOARD_MEMBERS, NOTE_COLOR_MAP, NOTE_COLOR_OPTIONS } from '../../../data/mockData';
import type { Memory } from '../../../data/mockData';
import Badge from '../../../components/ui/Badge';
import ConfirmModal from '../../../components/ui/ConfirmModal';
import EditMemoryPanel from './EditMemoryPanel';
import RelatedMemories from './RelatedMemories';

function formatDateFull(iso: string) {
  const d = new Date(iso);
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  return `${days[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

function formatReminderFull(iso: string) {
  const d = new Date(iso);
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const h = d.getHours();
  const m = d.getMinutes().toString().padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()} at ${hour}:${m} ${ampm}`;
}

function formatTimeAgo(iso: string) {
  const now = new Date('2026-08-08T14:10:57');
  const then = new Date(iso);
  const diff = now.getTime() - then.getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  return formatDateFull(iso);
}

const MEMBER_COLORS: Record<string, string> = {
  'member-001': '#f59e0b',
  'member-002': '#3b82f6',
  'member-003': '#10b981',
};

export default function MemoryDetailContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const memoryId = searchParams.get('id');

  const [memories, setMemories] = useState<Memory[]>(INITIAL_MEMORIES);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const memory = memories.find((m) => m.id === memoryId) ?? memories[0];
  const creator = BOARD_MEMBERS.find((m) => m.id === memory?.createdBy);
  const noteClass = memory ? NOTE_COLOR_MAP[memory.color] : 'note-yellow';
  const colorLabel = NOTE_COLOR_OPTIONS.find((o) => o.value === memory?.color)?.label ?? 'Yellow';

  const handleToggleStar = () => {
    setMemories((prev) =>
      prev.map((m) =>
        m.id === memory.id ? { ...m, isImportant: !m.isImportant } : m
      )
    );
    toast.success(memory.isImportant ? 'Removed from important' : 'Marked as important');
  };

  const handleDelete = () => {
    setDeleteOpen(false);
    toast.success('Memory deleted');
    router.push('/');
  };

  const handleSaveEdit = (updated: Partial<Memory>) => {
    setMemories((prev) =>
      prev.map((m) =>
        m.id === memory.id
          ? { ...m, ...updated, updatedAt: new Date().toISOString() }
          : m
      )
    );
    setEditOpen(false);
    toast.success('Memory updated', { description: `"${updated.title ?? memory.title}" has been saved.` });
  };

  if (!memory) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-lg font-600 text-foreground mb-2">Memory not found</p>
        <p className="text-sm text-muted-foreground mb-6">
          This memory may have been deleted or the link is invalid.
        </p>
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-500 hover:bg-primary/90 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Board
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl page-enter">
      {/* Back nav */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors hover-lift"
      >
        <ArrowLeft size={16} />
        Back to Memory Board
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main note card */}
        <div className="lg:col-span-2 space-y-4">
          {/* The sticky note */}
          <div className={`rounded-2xl border p-6 shadow-note-hover relative note-fold ${noteClass}`}>
            {/* Top actions */}
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <Badge label={memory.category} />
                  {memory.isImportant && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 text-[11px] font-600">
                      <Star size={10} fill="currentColor" />
                      Important
                    </span>
                  )}
                </div>
                <h1 className="text-xl font-700 text-foreground leading-tight">{memory.title}</h1>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={handleToggleStar}
                  title={memory.isImportant ? 'Remove from important' : 'Mark as important'}
                  className={`p-2 rounded-xl transition-all duration-150 active:scale-90 ${
                    memory.isImportant
                      ? 'text-yellow-500 bg-yellow-100 hover:bg-yellow-200' :'text-muted-foreground hover:text-yellow-500 hover:bg-yellow-50'
                  }`}
                >
                  <Star size={18} fill={memory.isImportant ? 'currentColor' : 'none'} />
                </button>
                <button
                  onClick={() => setEditOpen(true)}
                  title="Edit this memory"
                  className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-black/5 transition-colors"
                >
                  <Edit2 size={18} />
                </button>
                <button
                  onClick={() => setDeleteOpen(true)}
                  title="Delete this memory — this cannot be undone"
                  className="p-2 rounded-xl text-muted-foreground hover:text-red-600 hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="prose prose-sm max-w-none">
              <p className="text-[15px] text-foreground/80 leading-relaxed whitespace-pre-wrap">
                {memory.description || 'No description added.'}
              </p>
            </div>

            {/* Reminder */}
            {memory.reminder && (
              <div className="mt-4 flex items-center gap-2 px-3 py-2 bg-blue-50 border border-blue-200 rounded-xl">
                <Bell size={15} className="text-blue-600 flex-shrink-0" />
                <span className="text-sm text-blue-700 font-500">
                  Reminder set for {formatReminderFull(memory.reminder)}
                </span>
              </div>
            )}
          </div>

          {/* Edit panel */}
          {editOpen && (
            <EditMemoryPanel
              memory={memory}
              onSave={handleSaveEdit}
              onCancel={() => setEditOpen(false)}
            />
          )}
        </div>

        {/* Metadata sidebar */}
        <div className="space-y-4">
          <div className="bg-card rounded-2xl border border-border p-5 shadow-card">
            <h3 className="text-sm font-600 text-foreground mb-4">Details</h3>
            <dl className="space-y-3.5">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Tag size={13} className="text-muted-foreground" />
                </div>
                <div>
                  <dt className="text-[11px] font-500 text-muted-foreground uppercase tracking-wide">Category</dt>
                  <dd className="mt-0.5">
                    <Badge label={memory.category} />
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Palette size={13} className="text-muted-foreground" />
                </div>
                <div>
                  <dt className="text-[11px] font-500 text-muted-foreground uppercase tracking-wide">Note Color</dt>
                  <dd className="text-sm text-foreground mt-0.5 flex items-center gap-1.5">
                    <span className={`w-3 h-3 rounded-full inline-block ${NOTE_COLOR_OPTIONS.find(o => o.value === memory.color)?.bg ?? 'bg-yellow-200'}`} />
                    {colorLabel}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                  <User size={13} className="text-muted-foreground" />
                </div>
                <div>
                  <dt className="text-[11px] font-500 text-muted-foreground uppercase tracking-wide">Added by</dt>
                  <dd className="text-sm text-foreground mt-0.5 flex items-center gap-1.5">
                    {creator && (
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-700 text-white flex-shrink-0"
                        style={{ backgroundColor: MEMBER_COLORS[creator.id] ?? '#94a3b8' }}
                      >
                        {creator.avatar}
                      </div>
                    )}
                    {creator?.name ?? 'Unknown'}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Calendar size={13} className="text-muted-foreground" />
                </div>
                <div>
                  <dt className="text-[11px] font-500 text-muted-foreground uppercase tracking-wide">Created</dt>
                  <dd className="text-sm text-foreground mt-0.5">{formatDateFull(memory.createdAt)}</dd>
                  <dd className="text-xs text-muted-foreground">{formatTimeAgo(memory.createdAt)}</dd>
                </div>
              </div>

              {memory.updatedAt !== memory.createdAt && (
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock size={13} className="text-muted-foreground" />
                  </div>
                  <div>
                    <dt className="text-[11px] font-500 text-muted-foreground uppercase tracking-wide">Last Updated</dt>
                    <dd className="text-sm text-foreground mt-0.5">{formatTimeAgo(memory.updatedAt)}</dd>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Bell size={13} className="text-muted-foreground" />
                </div>
                <div>
                  <dt className="text-[11px] font-500 text-muted-foreground uppercase tracking-wide">Reminder</dt>
                  <dd className="text-sm text-foreground mt-0.5">
                    {memory.reminder ? formatReminderFull(memory.reminder) : (
                      <span className="text-muted-foreground">No reminder set</span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Star size={13} className="text-muted-foreground" />
                </div>
                <div>
                  <dt className="text-[11px] font-500 text-muted-foreground uppercase tracking-wide">Important</dt>
                  <dd className="text-sm mt-0.5">
                    {memory.isImportant ? (
                      <span className="flex items-center gap-1 text-yellow-600 font-500">
                        <CheckCircle size={13} />
                        Yes
                      </span>
                    ) : (
                      <span className="text-muted-foreground">No</span>
                    )}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Quick actions */}
          <div className="bg-card rounded-2xl border border-border p-4 shadow-card">
            <h3 className="text-sm font-600 text-foreground mb-3">Actions</h3>
            <div className="space-y-2">
              <button
                onClick={() => setEditOpen(true)}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-500 text-foreground hover:bg-muted transition-colors border border-border"
              >
                <Edit2 size={15} className="text-muted-foreground" />
                Edit Memory
              </button>
              <button
                onClick={handleToggleStar}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-500 text-foreground hover:bg-muted transition-colors border border-border"
              >
                <Star size={15} className={memory.isImportant ? 'text-yellow-500' : 'text-muted-foreground'} fill={memory.isImportant ? 'currentColor' : 'none'} />
                {memory.isImportant ? 'Remove from Important' : 'Mark as Important'}
              </button>
              <button
                onClick={() => setDeleteOpen(true)}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-500 text-red-600 hover:bg-red-50 transition-colors border border-red-100"
              >
                <Trash2 size={15} />
                Delete Memory
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Related memories */}
      <RelatedMemories
        currentMemory={memory}
        allMemories={memories}
      />

      {/* Delete confirmation */}
      <ConfirmModal
        isOpen={deleteOpen}
        title="Delete this memory?"
        message={`"${memory.title}" will be permanently removed from your board. This cannot be undone.`}
        confirmLabel="Delete Memory"
        cancelLabel="Keep It"
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
        variant="danger"
      />
    </div>
  );
}