'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, UserPlus, Trash2, Shield, User, Crown } from 'lucide-react';
import { toast } from 'sonner';
import { BOARD_MEMBERS, type BoardMember } from '../../../data/mockData';
import ConfirmModal from '../../../components/ui/ConfirmModal';

interface InviteFormValues {
  email: string;
  role: 'admin' | 'member';
}

const MEMBER_COLORS: Record<string, string> = {
  'member-001': '#f59e0b',
  'member-002': '#3b82f6',
  'member-003': '#10b981',
};

const ROLE_ICONS: Record<string, React.ReactNode> = {
  admin: <Crown size={12} />,
  member: <User size={12} />,
};

const ROLE_BADGE: Record<string, string> = {
  admin: 'bg-amber-100 text-amber-700',
  member: 'bg-slate-100 text-slate-600',
};

export default function MembersSettings() {
  const [members, setMembers] = useState<BoardMember[]>(BOARD_MEMBERS);
  const [removeTarget, setRemoveTarget] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset, formState: { errors, isSubmitting },
  } = useForm<InviteFormValues>({
    defaultValues: { email: '', role: 'member' },
  });

  const onInvite = async (data: InviteFormValues) => {
    await new Promise((r) => setTimeout(r, 500));
    // Backend integration point: POST /api/board/members with { email, role }
    const newMember: BoardMember = {
      id: `member-${Date.now()}`,
      name: data.email.split('@')[0].replace(/[._]/g, ' '),
      avatar: data.email.slice(0, 2).toUpperCase(),
      role: data.role,
      email: data.email,
      joinedAt: new Date().toISOString().split('T')[0],
    };
    setMembers((prev) => [...prev, newMember]);
    reset();
    toast.success('Invitation sent', { description: `${data.email} has been invited to the board.` });
  };

  const confirmRemove = () => {
    if (!removeTarget) return;
    setMembers((prev) => prev.filter((m) => m.id !== removeTarget));
    setRemoveTarget(null);
    toast.success('Member removed from board');
  };

  const targetMember = members.find((m) => m.id === removeTarget);

  return (
    <div className="space-y-5">
      {/* Current members */}
      <div className="bg-card border border-border rounded-2xl shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-base font-600 text-foreground">Board Members</h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            {members.length} {members.length === 1 ? 'person has' : 'people have'} access to this board.
          </p>
        </div>
        <ul className="divide-y divide-border">
          {members.map((member) => (
            <li key={member.id} className="flex items-center gap-4 px-6 py-4 hover:bg-muted/30 transition-colors">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-700 text-white flex-shrink-0"
                style={{ backgroundColor: MEMBER_COLORS[member.id] ?? '#94a3b8' }}
              >
                {member.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-600 text-foreground truncate">{member.name}</p>
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-600 ${ROLE_BADGE[member.role]}`}>
                    {ROLE_ICONS[member.role]}
                    {member.role === 'admin' ? 'Admin' : 'Member'}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground truncate">{member.email}</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Joined {member.joinedAt}
                </p>
              </div>
              {member.role !== 'admin' && (
                <button
                  onClick={() => setRemoveTarget(member.id)}
                  title="Remove member from board"
                  className="p-2 rounded-lg text-muted-foreground hover:text-red-600 hover:bg-red-50 transition-colors flex-shrink-0"
                >
                  <Trash2 size={15} />
                </button>
              )}
              {member.role === 'admin' && (
                <div className="p-2 text-muted-foreground/40 flex-shrink-0" title="Board owner cannot be removed">
                  <Shield size={15} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Invite form */}
      <div className="bg-card border border-border rounded-2xl shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-base font-600 text-foreground">Invite a Member</h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            Send an invitation to add someone to this board.
          </p>
        </div>
        <form onSubmit={handleSubmit(onInvite)} className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-sm font-500 text-foreground mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
              })}
              type="email"
              placeholder="colleague@example.com"
              className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring/30 focus:border-ring transition-all"
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-500 text-foreground mb-1">Role</label>
            <p className="text-xs text-muted-foreground mb-1.5">
              Admins can manage members and settings. Members can only add and edit memories.
            </p>
            <div className="flex gap-4">
              {(['member', 'admin'] as const).map((role) => (
                <label key={`role-${role}`} className="flex items-center gap-2 cursor-pointer">
                  <input
                    {...register('role')}
                    type="radio"
                    value={role}
                    className="accent-primary"
                  />
                  <span className="text-sm text-foreground capitalize">{role}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-600 hover:bg-primary/90 disabled:opacity-70 transition-all active:scale-95"
          >
            {isSubmitting ? (
              <><Loader2 size={15} className="animate-spin" />Sending...</>
            ) : (
              <><UserPlus size={15} />Send Invitation</>
            )}
          </button>
        </form>
      </div>

      <ConfirmModal
        isOpen={removeTarget !== null}
        title="Remove this member?"
        message={`${targetMember?.name ?? 'This member'} will lose access to the board immediately. Their memories will remain.`}
        confirmLabel="Remove Member"
        cancelLabel="Cancel"
        onConfirm={confirmRemove}
        onCancel={() => setRemoveTarget(null)}
        variant="danger"
      />
    </div>
  );
}