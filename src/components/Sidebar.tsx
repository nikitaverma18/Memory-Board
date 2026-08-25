'use client';

import React from 'react';
import Link from 'next/link';
import AppLogo from './ui/AppLogo';
import {
  LayoutGrid,
  Star,
  Briefcase,
  BookOpen,
  User,
  Lightbulb,
  Archive,
  Settings,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: number;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'nav-all',
    label: 'All Memories',
    href: '/',
    icon: <LayoutGrid size={18} />,
    badge: 10,
  },
  {
    id: 'nav-important',
    label: 'Important',
    href: '/?filter=Important',
    icon: <Star size={18} />,
    badge: 4,
  },
  {
    id: 'nav-work',
    label: 'Work',
    href: '/?filter=Work',
    icon: <Briefcase size={18} />,
    badge: 3,
  },
  {
    id: 'nav-learning',
    label: 'Learning',
    href: '/?filter=Learning',
    icon: <BookOpen size={18} />,
    badge: 2,
  },
  {
    id: 'nav-personal',
    label: 'Personal',
    href: '/?filter=Personal',
    icon: <User size={18} />,
    badge: 3,
  },
  {
    id: 'nav-ideas',
    label: 'Ideas',
    href: '/?filter=Ideas',
    icon: <Lightbulb size={18} />,
    badge: 2,
  },
  {
    id: 'nav-archived',
    label: 'Archived',
    href: '/?filter=Archived',
    icon: <Archive size={18} />,
  },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
  activeNav: string;
}

export default function Sidebar({
  collapsed,
  onToggle,
  mobileOpen,
  onMobileClose,
  activeNav,
}: SidebarProps) {
  const isActive = (href: string) => {
    if (href === '/') return activeNav === '/';
    return activeNav === href || activeNav.startsWith(href.split('?')[0]);
  };

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:flex flex-col bg-card border-r border-border sidebar-transition overflow-hidden flex-shrink-0 ${
          collapsed ? 'w-16' : 'w-60'
        }`}
      >
        {/* Logo */}
        <div
          className={`flex items-center border-b border-border flex-shrink-0 ${
            collapsed ? 'justify-center px-0 py-4' : 'px-5 py-4 gap-3'
          }`}
        >
          <div className="flex-shrink-0">
            <AppLogo size={32} />
          </div>
          {!collapsed && (
            <span className="font-bold text-[15px] text-foreground tracking-tight">
              MemoryBoard
            </span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto scrollbar-thin py-3 px-2">
          {!collapsed && (
            <p className="text-[11px] font-600 tracking-widest uppercase text-muted-foreground px-3 mb-2">
              Board
            </p>
          )}
          <ul className="space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    title={collapsed ? item.label : undefined}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-500 transition-all duration-150 group relative ${
                      active
                        ? 'bg-primary/10 text-primary' :'text-secondary-foreground hover:bg-muted hover:text-foreground'
                    } ${collapsed ? 'justify-center px-0' : ''}`}
                  >
                    <span className={`flex-shrink-0 ${active ? 'text-primary' : ''}`}>
                      {item.icon}
                    </span>
                    {!collapsed && (
                      <>
                        <span className="flex-1 truncate">{item.label}</span>
                        {item.badge !== undefined && (
                          <span
                            className={`text-[11px] font-600 rounded-full px-1.5 py-0.5 tabular-nums ${
                              active
                                ? 'bg-primary/20 text-primary' :'bg-muted text-muted-foreground'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                    {collapsed && item.badge !== undefined && (
                      <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
                    )}
                    {/* Tooltip for collapsed */}
                    {collapsed && (
                      <span className="absolute left-full ml-2 px-2 py-1 bg-foreground text-primary-foreground text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 z-50">
                        {item.label}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {!collapsed && (
            <div className="mt-4 pt-3 border-t border-border">
              <p className="text-[11px] font-600 tracking-widest uppercase text-muted-foreground px-3 mb-2">
                App
              </p>
            </div>
          )}
          {collapsed && <div className="mt-2 border-t border-border pt-2" />}
          <ul className="space-y-0.5">
            <li>
              <Link
                href="/settings"
                title={collapsed ? 'Settings' : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-500 transition-all duration-150 group relative ${
                  activeNav === '/settings' ?'bg-primary/10 text-primary' :'text-secondary-foreground hover:bg-muted hover:text-foreground'
                } ${collapsed ? 'justify-center px-0' : ''}`}
              >
                <Settings size={18} className="flex-shrink-0" />
                {!collapsed && <span className="flex-1 truncate">Settings</span>}
                {collapsed && (
                  <span className="absolute left-full ml-2 px-2 py-1 bg-foreground text-primary-foreground text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 z-50">
                    Settings
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </nav>

        {/* Members strip */}
        {!collapsed && (
          <div className="px-4 py-3 border-t border-border">
            <p className="text-[11px] font-600 tracking-widest uppercase text-muted-foreground mb-2">
              Members
            </p>
            <div className="flex items-center gap-1">
              {['PS', 'AM', 'SR'].map((initials, i) => (
                <div
                  key={`sidebar-member-${initials}`}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-700 text-white flex-shrink-0"
                  style={{ backgroundColor: ['#f59e0b', '#3b82f6', '#10b981'][i], zIndex: 3 - i, marginLeft: i > 0 ? '-6px' : '0' }}
                  title={['Priya Sharma', 'Arjun Mehta', 'Sofia Reyes'][i]}
                >
                  {initials}
                </div>
              ))}
              <span className="ml-2 text-xs text-muted-foreground">3 members</span>
            </div>
          </div>
        )}

        {/* Collapse toggle */}
        <button
          onClick={onToggle}
          className="flex items-center justify-center h-10 border-t border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-150"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </aside>

      {/* Mobile sidebar drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-card border-r border-border flex flex-col lg:hidden sidebar-transition ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <AppLogo size={32} />
            <span className="font-bold text-[15px] text-foreground tracking-tight">
              MemoryBoard
            </span>
          </div>
          <button
            onClick={onMobileClose}
            className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto scrollbar-thin py-3 px-3">
          <p className="text-[11px] font-600 tracking-widest uppercase text-muted-foreground px-3 mb-2">
            Board
          </p>
          <ul className="space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={`mobile-${item.id}`}>
                  <Link
                    href={item.href}
                    onClick={onMobileClose}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-500 transition-all duration-150 ${
                      active
                        ? 'bg-primary/10 text-primary' :'text-secondary-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <span className={active ? 'text-primary' : ''}>{item.icon}</span>
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge !== undefined && (
                      <span
                        className={`text-[11px] font-600 rounded-full px-1.5 py-0.5 tabular-nums ${
                          active
                            ? 'bg-primary/20 text-primary' :'bg-muted text-muted-foreground'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-3 border-t border-border">
            <ul>
              <li>
                <Link
                  href="/settings"
                  onClick={onMobileClose}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-500 transition-all duration-150 ${
                    activeNav === '/settings' ?'bg-primary/10 text-primary' :'text-secondary-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Settings size={18} />
                  <span>Settings</span>
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <div className="px-4 py-3 border-t border-border">
          <div className="flex items-center gap-1">
            {['PS', 'AM', 'SR'].map((initials, i) => (
              <div
                key={`mobile-member-${initials}`}
                className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-700 text-white flex-shrink-0"
                style={{ backgroundColor: ['#f59e0b', '#3b82f6', '#10b981'][i] }}
              >
                {initials}
              </div>
            ))}
            <span className="ml-2 text-xs text-muted-foreground">3 active members</span>
          </div>
        </div>
      </aside>
    </>
  );
}