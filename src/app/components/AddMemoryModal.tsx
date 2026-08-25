'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { X, Loader2 } from 'lucide-react';
import type { Memory, NoteColor } from '../../data/mockData';
import { CATEGORIES, NOTE_COLOR_OPTIONS } from '../../data/mockData';

interface FormValues {
  title: string;
  description: string;
  category: Exclude<import('../../data/mockData').Category, 'All' | 'Archived'>;
  color: NoteColor;
  isImportant: boolean;
  reminder: string;
}

interface AddMemoryModalProps {
  isOpen: boolean;
  editMemory: Memory | null;
  onClose: () => void;
  onSave: (data: Omit<Memory, 'id' | 'createdAt' | 'updatedAt' | 'createdBy' | 'isArchived'>) => void;
}

export default function AddMemoryModal({
  isOpen,
  editMemory,
  onClose,
  onSave,
}: AddMemoryModalProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      title: '',
      description: '',
      category: 'Personal',
      color: 'yellow',
      isImportant: false,
      reminder: '',
    },
  });

  const selectedColor = watch('color');
  const isImportant = watch('isImportant');

  useEffect(() => {
    if (isOpen) {
      if (editMemory) {
        reset({
          title: editMemory.title,
          description: editMemory.description,
          category: editMemory.category,
          color: editMemory.color,
          isImportant: editMemory.isImportant,
          reminder: editMemory.reminder ?? '',
        });
      } else {
        reset({
          title: '',
          description: '',
          category: 'Personal',
          color: 'yellow',
          isImportant: false,
          reminder: '',
        });
      }
    }
  }, [isOpen, editMemory, reset]);

  const onSubmit = async (data: FormValues) => {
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 fade-in">
      <div
        className="absolute inset-0 bg-foreground/30 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-card rounded-2xl shadow-modal w-full max-w-md max-h-[90vh] overflow-y-auto scrollbar-thin scale-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-card z-10">
          <h2 className="text-base font-700 text-foreground">
            {editMemory ? 'Edit Memory' : 'Add New Memory'}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="px-6 py-5 space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-500 text-foreground mb-1">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              {...register('title', {
                required: 'Title is required',
                maxLength: { value: 80, message: 'Title must be under 80 characters' },
              })}
              type="text"
              placeholder="What do you want to remember?"
              className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring/30 focus:border-ring transition-all"
            />
            {errors.title && (
              <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-500 text-foreground mb-1">
              Description
            </label>
            <p className="text-xs text-muted-foreground mb-1.5">
              Add any details, links, or context you want to preserve.
            </p>
            <textarea
              {...register('description')}
              rows={3}
              placeholder="Add more details..."
              className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring/30 focus:border-ring transition-all resize-none"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-500 text-foreground mb-1">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              {...register('category', { required: 'Category is required' })}
              className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring/30 focus:border-ring transition-all"
            >
              {CATEGORIES.map((cat) => (
                <option key={`opt-${cat}`} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="text-xs text-red-500 mt-1">{errors.category.message}</p>
            )}
          </div>

          {/* Color picker */}
          <div>
            <label className="block text-sm font-500 text-foreground mb-2">
              Note Color
            </label>
            <div className="flex items-center gap-2 flex-wrap">
              {NOTE_COLOR_OPTIONS.map((opt) => (
                <button
                  key={`color-${opt.value}`}
                  type="button"
                  onClick={() => setValue('color', opt.value)}
                  title={opt.label}
                  className={`w-8 h-8 rounded-full transition-all duration-150 ${opt.bg} ${
                    selectedColor === opt.value
                      ? 'ring-2 ring-offset-2 ring-foreground scale-110'
                      : 'hover:scale-105'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Important toggle */}
          <div className="flex items-center justify-between py-3 px-4 bg-muted/50 rounded-xl">
            <div>
              <p className="text-sm font-500 text-foreground">Mark as Important</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Highlight this memory on your board
              </p>
            </div>
            <button
              type="button"
              onClick={() => setValue('isImportant', !isImportant)}
              className={`relative w-11 h-6 rounded-full transition-all duration-200 flex-shrink-0 ${
                isImportant ? 'bg-primary' : 'bg-border'
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200 ${
                  isImportant ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Reminder */}
          <div>
            <label className="block text-sm font-500 text-foreground mb-1">
              Reminder (optional)
            </label>
            <p className="text-xs text-muted-foreground mb-1.5">
              Get notified at a specific date and time.
            </p>
            <input
              {...register('reminder')}
              type="datetime-local"
              className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring/30 focus:border-ring transition-all"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl border border-border text-sm font-500 text-foreground hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-600 hover:bg-primary/90 disabled:opacity-70 transition-all duration-150 active:scale-95"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  Saving...
                </>
              ) : (
                editMemory ? 'Save Changes' : 'Save Memory'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}