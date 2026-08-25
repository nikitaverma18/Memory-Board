'use client';

import React, { useState } from 'react';
import { LayoutGrid, Users, Tag, Bell,  } from 'lucide-react';
import BoardSettings from './BoardSettings';
import MembersSettings from './MembersSettings';
import CategoriesSettings from './CategoriesSettings';
import NotificationSettings from './NotificationSettings';

type SettingsTab = 'board' | 'members' | 'categories' | 'notifications';

const TABS: { id: SettingsTab; label: string; icon: React.ReactNode }[] = [
  { id: 'board', label: 'Board', icon: <LayoutGrid size={16} /> },
  { id: 'members', label: 'Members', icon: <Users size={16} /> },
  { id: 'categories', label: 'Categories', icon: <Tag size={16} /> },
  { id: 'notifications', label: 'Notifications', icon: <Bell size={16} /> },
];

export default function SettingsContent() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('board');

  return (
    <div className="space-y-6 page-enter">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-700 text-foreground">Settings</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your board preferences, members, and notifications.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left nav */}
        <aside className="lg:w-52 flex-shrink-0">
          <nav className="bg-card border border-border rounded-2xl p-2 shadow-card">
            <ul className="space-y-0.5">
              {TABS.map((tab) => (
                <li key={`settings-tab-${tab.id}`}>
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-500 transition-all duration-150 text-left ${
                      activeTab === tab.id
                        ? 'bg-primary/10 text-primary' :'text-secondary-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <span className={activeTab === tab.id ? 'text-primary' : 'text-muted-foreground'}>
                      {tab.icon}
                    </span>
                    {tab.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {activeTab === 'board' && <BoardSettings />}
          {activeTab === 'members' && <MembersSettings />}
          {activeTab === 'categories' && <CategoriesSettings />}
          {activeTab === 'notifications' && <NotificationSettings />}
        </div>
      </div>
    </div>
  );
}