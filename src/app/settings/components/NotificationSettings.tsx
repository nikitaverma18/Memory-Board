'use client';

import React, { useState } from 'react';
import { Loader2, Save, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

interface NotifPrefs {
  reminderEnabled: boolean;
  reminderLeadTime: '15min' | '30min' | '1hour' | '1day';
  dailyDigest: boolean;
  digestTime: string;
  newMemoryAlert: boolean;
  memberActivityAlert: boolean;
  browserPush: boolean;
}

export default function NotificationSettings() {
  const [prefs, setPrefs] = useState<NotifPrefs>({
    reminderEnabled: true,
    reminderLeadTime: '30min',
    dailyDigest: true,
    digestTime: '08:00',
    newMemoryAlert: true,
    memberActivityAlert: false,
    browserPush: false,
  });
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);

  const update = <K extends keyof NotifPrefs>(key: K, value: NotifPrefs[K]) => {
    setPrefs((prev) => ({ ...prev, [key]: value }));
    setDirty(true);
  };

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 600));
    // Backend integration point: PATCH /api/board/notification-prefs with prefs
    setSaving(false);
    setDirty(false);
    toast.success('Notification preferences saved');
  };

  const Toggle = ({
    enabled,
    onToggle,
  }: {
    enabled: boolean;
    onToggle: () => void;
  }) => (
    <button
      type="button"
      onClick={onToggle}
      className={`relative w-11 h-6 rounded-full transition-all duration-200 flex-shrink-0 ${
        enabled ? 'bg-primary' : 'bg-border'
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200 ${
          enabled ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );

  return (
    <div className="space-y-5">
      {/* Reminders */}
      <div className="bg-card border border-border rounded-2xl shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-base font-600 text-foreground">Reminder Notifications</h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            Control how and when you receive reminder alerts.
          </p>
        </div>
        <div className="px-6 py-5 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-500 text-foreground">Enable Reminders</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Get notified when a memory reminder is due.
              </p>
            </div>
            <Toggle
              enabled={prefs.reminderEnabled}
              onToggle={() => update('reminderEnabled', !prefs.reminderEnabled)}
            />
          </div>

          {prefs.reminderEnabled && (
            <div className="pl-4 border-l-2 border-primary/20 space-y-3">
              <div>
                <label className="block text-sm font-500 text-foreground mb-1">
                  Notify me before
                </label>
                <select
                  value={prefs.reminderLeadTime}
                  onChange={(e) => update('reminderLeadTime', e.target.value as NotifPrefs['reminderLeadTime'])}
                  className="w-full max-w-xs px-3 py-2 rounded-xl border border-input bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring/30 transition-all"
                >
                  <option value="15min">15 minutes before</option>
                  <option value="30min">30 minutes before</option>
                  <option value="1hour">1 hour before</option>
                  <option value="1day">1 day before</option>
                </select>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-500 text-foreground">Browser Push Notifications</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Receive push alerts in your browser even when the tab is closed.
              </p>
            </div>
            <Toggle
              enabled={prefs.browserPush}
              onToggle={() => update('browserPush', !prefs.browserPush)}
            />
          </div>
        </div>
      </div>

      {/* Daily digest */}
      <div className="bg-card border border-border rounded-2xl shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-base font-600 text-foreground">Daily Digest</h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            Receive a morning summary of your board's activity and upcoming reminders.
          </p>
        </div>
        <div className="px-6 py-5 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-500 text-foreground">Enable Daily Digest</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                A daily summary email with new memories and reminders due today.
              </p>
            </div>
            <Toggle
              enabled={prefs.dailyDigest}
              onToggle={() => update('dailyDigest', !prefs.dailyDigest)}
            />
          </div>

          {prefs.dailyDigest && (
            <div className="pl-4 border-l-2 border-primary/20">
              <label className="block text-sm font-500 text-foreground mb-1">
                Digest delivery time
              </label>
              <input
                type="time"
                value={prefs.digestTime}
                onChange={(e) => update('digestTime', e.target.value)}
                className="px-3 py-2 rounded-xl border border-input bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring/30 transition-all"
              />
            </div>
          )}
        </div>
      </div>

      {/* Activity alerts */}
      <div className="bg-card border border-border rounded-2xl shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-base font-600 text-foreground">Activity Alerts</h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            Stay informed about what your board members are doing.
          </p>
        </div>
        <div className="px-6 py-5 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-500 text-foreground">New Memory Added</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Notify me when another member adds a memory to the board.
              </p>
            </div>
            <Toggle
              enabled={prefs.newMemoryAlert}
              onToggle={() => update('newMemoryAlert', !prefs.newMemoryAlert)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-500 text-foreground">Member Activity</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Notify me when a member edits or deletes a memory.
              </p>
            </div>
            <Toggle
              enabled={prefs.memberActivityAlert}
              onToggle={() => update('memberActivityAlert', !prefs.memberActivityAlert)}
            />
          </div>
        </div>
      </div>

      {/* Save bar */}
      <div className={`sticky bottom-0 bg-card border border-border rounded-2xl shadow-modal px-6 py-4 flex items-center justify-between transition-all duration-200 ${dirty ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
        <p className="text-sm text-muted-foreground flex items-center gap-1.5">
          {dirty && <><AlertTriangle size={14} className="text-amber-500" />Unsaved changes</>}
        </p>
        <button
          onClick={handleSave}
          disabled={saving || !dirty}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-600 hover:bg-primary/90 disabled:opacity-50 transition-all active:scale-95"
        >
          {saving ? (
            <><Loader2 size={15} className="animate-spin" />Saving...</>
          ) : (
            <><Save size={15} />Save Preferences</>
          )}
        </button>
      </div>
    </div>
  );
}