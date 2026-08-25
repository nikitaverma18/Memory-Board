'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, Save, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';
import ConfirmModal from '../../../components/ui/ConfirmModal';

interface BoardFormValues {
  boardName: string;
  boardDescription: string;
  defaultView: 'grid' | 'list';
  defaultSort: 'newest' | 'oldest' | 'important' | 'reminder';
}

export default function BoardSettings() {
  const [dangerOpen, setDangerOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<BoardFormValues>({
    defaultValues: {
      boardName: 'Our Shared MemoryBoard',
      boardDescription: 'A shared board for Priya, Arjun, and Sofia to capture things they never want to forget.',
      defaultView: 'grid',
      defaultSort: 'newest',
    },
  });

  const onSubmit = async (data: BoardFormValues) => {
    await new Promise((r) => setTimeout(r, 600));
    // Backend integration point: PATCH /api/board with data
    toast.success('Board settings saved', {
      description: `"${data.boardName}" has been updated.`,
    });
  };

  const handleClearBoard = () => {
    setDangerOpen(false);
    // Backend integration point: DELETE /api/board/memories
    toast.success('Board cleared', { description: 'All memories have been permanently deleted.' });
  };

  return (
    <div className="space-y-5">
      {/* Board settings card */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="bg-card border border-border rounded-2xl shadow-card overflow-hidden">
          <div className="px-6 py-4 border-b border-border">
            <h3 className="text-base font-600 text-foreground">Board Settings</h3>
            <p className="text-sm text-muted-foreground mt-0.5">
              Configure your board name and default display preferences.
            </p>
          </div>
          <div className="px-6 py-5 space-y-5">
            {/* Board name */}
            <div>
              <label className="block text-sm font-500 text-foreground mb-1">
                Board Name <span className="text-red-500">*</span>
              </label>
              <p className="text-xs text-muted-foreground mb-1.5">
                This name appears in the sidebar and browser tab.
              </p>
              <input
                {...register('boardName', {
                  required: 'Board name is required',
                  minLength: { value: 2, message: 'Name must be at least 2 characters' },
                  maxLength: { value: 60, message: 'Name must be under 60 characters' },
                })}
                type="text"
                className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring/30 focus:border-ring transition-all"
              />
              {errors.boardName && (
                <p className="text-xs text-red-500 mt-1">{errors.boardName.message}</p>
              )}
            </div>

            {/* Board description */}
            <div>
              <label className="block text-sm font-500 text-foreground mb-1">
                Board Description
              </label>
              <p className="text-xs text-muted-foreground mb-1.5">
                A short description visible to all members.
              </p>
              <textarea
                {...register('boardDescription')}
                rows={3}
                className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring/30 focus:border-ring transition-all resize-none"
              />
            </div>

            {/* Default view */}
            <div>
              <label className="block text-sm font-500 text-foreground mb-2">
                Default View
              </label>
              <div className="flex gap-3">
                {(['grid', 'list'] as const).map((view) => (
                  <label
                    key={`view-${view}`}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      {...register('defaultView')}
                      type="radio"
                      value={view}
                      className="accent-primary"
                    />
                    <span className="text-sm text-foreground capitalize">{view} view</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Default sort */}
            <div>
              <label className="block text-sm font-500 text-foreground mb-1">
                Default Sort Order
              </label>
              <select
                {...register('defaultSort')}
                className="w-full max-w-xs px-3 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring/30 transition-all"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="important">Important first</option>
                <option value="reminder">By reminder date</option>
              </select>
            </div>
          </div>

          {/* Sticky footer */}
          <div className="px-6 py-4 border-t border-border bg-muted/30 flex items-center justify-between">
            {isDirty && (
              <p className="text-xs text-amber-600 font-500 flex items-center gap-1.5">
                <AlertTriangle size={12} />
                Unsaved changes
              </p>
            )}
            <div className="ml-auto">
              <button
                type="submit"
                disabled={isSubmitting || !isDirty}
                className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-600 hover:bg-primary/90 disabled:opacity-50 transition-all active:scale-95"
              >
                {isSubmitting ? (
                  <><Loader2 size={15} className="animate-spin" />Saving...</>
                ) : (
                  <><Save size={15} />Save Changes</>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Danger zone */}
      <div className="bg-card border border-red-200 rounded-2xl shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-red-100 bg-red-50/50">
          <h3 className="text-base font-600 text-red-700">Danger Zone</h3>
          <p className="text-sm text-red-600/80 mt-0.5">
            These actions are permanent and cannot be undone.
          </p>
        </div>
        <div className="px-6 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="text-sm font-500 text-foreground">Clear All Memories</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Permanently delete every memory from this board for all members.
              </p>
            </div>
            <button
              onClick={() => setDangerOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500 text-white text-sm font-600 hover:bg-red-600 transition-all active:scale-95 whitespace-nowrap"
            >
              <AlertTriangle size={15} />
              Clear Board
            </button>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={dangerOpen}
        title="Clear all memories?"
        message="Every memory on this board will be permanently deleted for all members. This cannot be undone."
        confirmLabel="Yes, Clear Board"
        cancelLabel="Cancel"
        onConfirm={handleClearBoard}
        onCancel={() => setDangerOpen(false)}
        variant="danger"
      />
    </div>
  );
}