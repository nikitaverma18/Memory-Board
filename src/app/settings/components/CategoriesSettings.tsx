'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Plus, Trash2, Edit2, Check, X, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import ConfirmModal from '../../../components/ui/ConfirmModal';

interface CategoryItem {
  id: string;
  name: string;
  color: string;
  memoryCount: number;
}

const INITIAL_CATEGORIES: CategoryItem[] = [
  { id: 'cat-learning', name: 'Learning', color: '#3b82f6', memoryCount: 2 },
  { id: 'cat-work', name: 'Work', color: '#10b981', memoryCount: 3 },
  { id: 'cat-personal', name: 'Personal', color: '#ec4899', memoryCount: 3 },
  { id: 'cat-ideas', name: 'Ideas', color: '#f97316', memoryCount: 2 },
];

const COLOR_PRESETS = [
  '#f59e0b', '#ef4444', '#8b5cf6', '#3b82f6',
  '#10b981', '#ec4899', '#f97316', '#06b6d4',
  '#84cc16', '#6366f1', '#14b8a6', '#e11d48',
];

interface AddCategoryFormValues {
  name: string;
  color: string;
}

export default function CategoriesSettings() {
  const [categories, setCategories] = useState<CategoryItem[]>(INITIAL_CATEGORIES);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editColor, setEditColor] = useState('#3b82f6');
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState(COLOR_PRESETS[0]);

  const {
    register,
    handleSubmit,
    reset,
    setValue: setFormValue,
    formState: { errors, isSubmitting },
  } = useForm<AddCategoryFormValues>({
    defaultValues: { name: '', color: COLOR_PRESETS[0] },
  });

  const onAddCategory = async (data: AddCategoryFormValues) => {
    await new Promise((r) => setTimeout(r, 400));
    // Backend integration point: POST /api/categories
    const newCat: CategoryItem = {
      id: `cat-${Date.now()}`,
      name: data.name.trim(),
      color: selectedColor,
      memoryCount: 0,
    };
    setCategories((prev) => [...prev, newCat]);
    reset();
    setSelectedColor(COLOR_PRESETS[0]);
    toast.success('Category created', { description: `"${data.name}" is now available.` });
  };

  const startEdit = (cat: CategoryItem) => {
    setEditingId(cat.id);
    setEditName(cat.name);
    setEditColor(cat.color);
  };

  const saveEdit = (id: string) => {
    if (!editName.trim()) return;
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, name: editName.trim(), color: editColor } : c))
    );
    setEditingId(null);
    // Backend integration point: PATCH /api/categories/:id
    toast.success('Category updated');
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    const cat = categories.find((c) => c.id === deleteTarget);
    setCategories((prev) => prev.filter((c) => c.id !== deleteTarget));
    setDeleteTarget(null);
    // Backend integration point: DELETE /api/categories/:id
    toast.success('Category deleted', { description: `"${cat?.name}" has been removed.` });
  };

  const deleteTargetCat = categories.find((c) => c.id === deleteTarget);

  return (
    <div className="space-y-5">
      {/* Existing categories */}
      <div className="bg-card border border-border rounded-2xl shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-base font-600 text-foreground">Categories</h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            Organize your memories with custom categories and colors.
          </p>
        </div>
        <ul className="divide-y divide-border">
          {categories.map((cat) => (
            <li key={cat.id} className="flex items-center gap-4 px-6 py-3.5 hover:bg-muted/30 transition-colors">
              {editingId === cat.id ? (
                <div className="flex-1 flex items-center gap-3 flex-wrap">
                  <div
                    className="w-8 h-8 rounded-xl flex-shrink-0 border-2 border-white shadow-sm"
                    style={{ backgroundColor: editColor }}
                  />
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="flex-1 min-w-32 px-3 py-1.5 rounded-lg border border-input bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring/30"
                    autoFocus
                  />
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {COLOR_PRESETS.slice(0, 8).map((c) => (
                      <button
                        key={`edit-preset-${c}`}
                        type="button"
                        onClick={() => setEditColor(c)}
                        className="w-5 h-5 rounded-full transition-transform hover:scale-110"
                        style={{ backgroundColor: c, outline: editColor === c ? `2px solid ${c}` : 'none', outlineOffset: '2px' }}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => saveEdit(cat.id)}
                      className="p-1.5 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors"
                    >
                      <Check size={14} />
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div
                    className="w-8 h-8 rounded-xl flex-shrink-0 shadow-sm"
                    style={{ backgroundColor: cat.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-600 text-foreground">{cat.name}</p>
                    <p className="text-xs text-muted-foreground tabular-nums">
                      {cat.memoryCount} {cat.memoryCount === 1 ? 'memory' : 'memories'}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => startEdit(cat)}
                      title="Edit category"
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(cat.id)}
                      title="Delete category — memories will not be deleted"
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Add category */}
      <div className="bg-card border border-border rounded-2xl shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-base font-600 text-foreground">Add New Category</h3>
        </div>
        <form onSubmit={handleSubmit(onAddCategory)} className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-sm font-500 text-foreground mb-1">
              Category Name <span className="text-red-500">*</span>
            </label>
            <input
              {...register('name', {
                required: 'Category name is required',
                maxLength: { value: 30, message: 'Name must be under 30 characters' },
              })}
              type="text"
              placeholder="e.g. Health, Finance, Travel..."
              className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring/30 focus:border-ring transition-all"
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-500 text-foreground mb-2">Color</label>
            <div className="flex items-center gap-2 flex-wrap">
              {COLOR_PRESETS.map((c) => (
                <button
                  key={`preset-${c}`}
                  type="button"
                  onClick={() => { setSelectedColor(c); setFormValue('color', c); }}
                  className="w-7 h-7 rounded-full transition-all duration-150 hover:scale-110"
                  style={{
                    backgroundColor: c,
                    outline: selectedColor === c ? `2px solid ${c}` : 'none',
                    outlineOffset: '2px',
                    transform: selectedColor === c ? 'scale(1.15)' : undefined,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-xl">
            <div className="w-6 h-6 rounded-lg" style={{ backgroundColor: selectedColor }} />
            <span className="text-sm text-foreground">Preview swatch</span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-600 hover:bg-primary/90 disabled:opacity-70 transition-all active:scale-95"
          >
            {isSubmitting ? (
              <><Loader2 size={15} className="animate-spin" />Creating...</>
            ) : (
              <><Plus size={15} />Add Category</>
            )}
          </button>
        </form>
      </div>

      <ConfirmModal
        isOpen={deleteTarget !== null}
        title="Delete this category?"
        message={`"${deleteTargetCat?.name}" will be removed. Memories in this category will not be deleted, but they will lose their category assignment.`}
        confirmLabel="Delete Category"
        cancelLabel="Keep It"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
        variant="warning"
      />
    </div>
  );
}