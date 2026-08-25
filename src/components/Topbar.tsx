'use client';

import React, { useState } from 'react';
import { Menu, Bell, Search, X } from 'lucide-react';

interface TopbarProps {
  onMobileMenuOpen: () => void;
}

export default function Topbar({ onMobileMenuOpen }: TopbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const notifications = [
    {
      id: 'notif-001',
      text: "Reminder: Finish Module 5B is due tomorrow",
      time: '2h ago',
      unread: true,
    },
    {
      id: 'notif-002',
      text: "Arjun Mehta added a new memory: Microservices talk",
      time: '4h ago',
      unread: true,
    },
    {
      id: 'notif-003',
      text: "Reminder: Book dentist appointment — Aug 11",
      time: '1d ago',
      unread: false,
    },
  ];

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header className="h-14 bg-card border-b border-border flex items-center px-4 lg:px-6 gap-3 flex-shrink-0 z-30">
      {/* Mobile menu button */}
      <button
        onClick={onMobileMenuOpen}
        className="lg:hidden p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
      >
        <Menu size={20} />
      </button>

      {/* Page title */}
      <div className="flex-1 min-w-0">
        <h1 className="text-[15px] font-600 text-foreground truncate hidden sm:block">
          My Memory Board
        </h1>
      </div>

      {/* Desktop search */}
      <div className="hidden md:flex items-center gap-2 bg-muted rounded-lg px-3 py-1.5 w-56 lg:w-72">
        <Search size={15} className="text-muted-foreground flex-shrink-0" />
        <input
          type="text"
          placeholder="Search memories..."
          className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none flex-1 min-w-0"
        />
      </div>

      {/* Mobile search toggle */}
      <button
        onClick={() => setSearchOpen((p) => !p)}
        className="md:hidden p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
      >
        {searchOpen ? <X size={18} /> : <Search size={18} />}
      </button>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => setNotifOpen((p) => !p)}
          className="relative p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          )}
        </button>

        {notifOpen && (
          <div className="absolute right-0 top-full mt-1 w-80 bg-card border border-border rounded-xl shadow-modal z-50 scale-in overflow-hidden">
            <div className="px-4 py-3 border-b border-border flex items-center justify-between">
              <span className="text-sm font-600 text-foreground">Notifications</span>
              {unreadCount > 0 && (
                <span className="text-xs bg-primary/10 text-primary font-600 px-2 py-0.5 rounded-full">
                  {unreadCount} new
                </span>
              )}
            </div>
            <ul className="divide-y divide-border max-h-64 overflow-y-auto scrollbar-thin">
              {notifications.map((n) => (
                <li
                  key={n.id}
                  className={`px-4 py-3 text-sm cursor-pointer hover:bg-muted transition-colors ${
                    n.unread ? 'bg-primary/5' : ''
                  }`}
                >
                  <p className="text-foreground leading-snug">{n.text}</p>
                  <p className="text-muted-foreground text-xs mt-1">{n.time}</p>
                </li>
              ))}
            </ul>
            <div className="px-4 py-2.5 border-t border-border">
              <button
                onClick={() => setNotifOpen(false)}
                className="text-xs text-primary font-500 hover:underline"
              >
                Mark all as read
              </button>
            </div>
          </div>
        )}
      </div>

      {/* User avatar */}
      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-[11px] font-700 text-white flex-shrink-0 cursor-pointer hover:opacity-90 transition-opacity">
        PS
      </div>

      {/* Click outside to close notif */}
      {notifOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setNotifOpen(false)}
        />
      )}
    </header>
  );
}