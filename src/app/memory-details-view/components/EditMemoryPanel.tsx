'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, X } from 'lucide-react';
import type { Memory, NoteColor } from '../../../data/mockData';
import { CATEGORIES, NOTE_COLOR_OPTIONS } from '../../../data/mockData';

interface EditFormValues {
  title: string;
  description: string;
  category: Exclude<import('../../../data/mockData').Category, 'All' | 'Archived'>;
  color: NoteColor;
  isImportant: boolean;
  reminder: string;
}

interface EditMemoryPanelProps {
  memory: Memory;
  onSave: (updated: Partial<Memory>) => void;
  onCancel: () => void;
}

export default function EditMemoryPanel({ memory, onSave, onCancel }: EditMemoryPanelProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EditFormValues>({
    defaultValues: {
      title: memory.title,
      description: memory.description,
      category: memory.category,
      color: memory.color,
      isImportant: memory.isImportant,
      reminder: memory.reminder ?? '',
    },
  });

  const selectedColor = watch('color');
  const isImportant = watch('isImportant');

  const onSubmit = async (data: EditFormValues) => {
    await new Promise((r) => setTimeout(r, 400));
    onSave({
      title: data.title.trim(),
      description: data.description.trim(),
      category: data.category,
      color: data.color,
      isImportant: data.isImportant,
      reminder: data.reminder || null,
    });
  };

  return (
    <div className="bg-card rounded-2xl border border-border shadow-card p-5 slide-up">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-600 text-foreground">Edit Memory</h3>
        <button
          onClick={onCancel}
          className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-500 text-foreground mb-1">Title *</label>
          <input
            {...register('title', { required: 'Title is required' })}
            type="text"
            className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring/30 focus:border-ring transition-all"
          />
          {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-500 text-foreground mb-1">Description</label>
          <textarea
            {...register('description')}
            rows={3}
            className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring/30 focus:border-ring transition-all resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-500 text-foreground mb-1">Category</label>
            <select
              {...register('category')}
              className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring/30 transition-all"
            >
              {CATEGORIES.map((cat) => (
                <option key={`edit-opt-${cat}`} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-500 text-foreground mb-1">Reminder</label>
            <input
              {...register('reminder')}
              type="datetime-local"
              className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring/30 transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-500 text-foreground mb-2">Note Color</label>
          <div className="flex items-center gap-2">
            {NOTE_COLOR_OPTIONS.map((opt) => (
              <button
                key={`edit-color-${opt.value}`}
                type="button"
                onClick={() => setValue('color', opt.value)}
                title={opt.label}
                className={`w-7 h-7 rounded-full transition-all duration-150 ${opt.bg} ${
                  selectedColor === opt.value ? 'ring-2 ring-offset-2 ring-foreground scale-110' : 'hover:scale-105'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between py-2.5 px-3.5 bg-muted/50 rounded-xl">
          <span className="text-sm font-500 text-foreground">Important</span>
          <button
            type="button"
            onClick={() => setValue('isImportant', !isImportant)}
            className={`relative w-10 h-5 rounded-full transition-all duration-200 ${isImportant ? 'bg-primary' : 'bg-border'}`}
          >
            <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 ${isImportant ? 'translate-x-5' : 'translate-x-0'}`} />
          </button>
        </div>

        <div className="flex gap-3 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-2.5 rounded-xl border border-border text-sm font-500 text-foreground hover:bg-muted transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-600 hover:bg-primary/90 disabled:opacity-70 transition-all active:scale-95"
          >
            {isSubmitting ? <><Loader2 size={14} className="animate-spin" />Saving...</> : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}