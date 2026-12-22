'use client';

import React from 'react';
import { Calendar, Users, Settings, Search, ShieldCheck, Terminal, Command } from 'lucide-react';

interface NavbarProps {
  activeTab: 'dashboard' | 'contacts' | 'settings';
  setActiveTab: (tab: 'dashboard' | 'contacts' | 'settings') => void;
  selectedContactName?: string;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenMcpInspector: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  selectedContactName,
  searchQuery,
  setSearchQuery,
  onOpenMcpInspector,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo & Name */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 font-bold text-white shadow-sm">
            M
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-base font-bold tracking-tight text-slate-100">
                MeetingMind
              </span>
              <span className="rounded bg-blue-500/10 border border-blue-500/30 px-2 py-0.5 text-[10px] font-semibold text-blue-400">
                Enterprise v2.4
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">Relationship Memory Engine</p>
          </div>
        </div>

        {/* Global Search Bar with Keyboard Shortcut Badge */}
        <div className="hidden md:flex flex-1 max-w-xs lg:max-w-md mx-6">
          <div className="relative w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search meetings, contacts, transcripts, or promises..."
              className="w-full rounded-lg border border-slate-800 bg-slate-900/90 py-2 pl-9 pr-10 text-xs text-slate-200 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
            />
            <div className="absolute right-2.5 top-2 flex items-center space-x-0.5 rounded border border-slate-700 bg-slate-800/80 px-1.5 py-0.5 text-[10px] font-medium text-slate-400">
              <Command className="h-3 w-3" />
              <span>K</span>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* Live MCP Inspector Badge */}
          <button
            onClick={onOpenMcpInspector}
            className="flex items-center space-x-1.5 rounded-lg border border-emerald-500/30 bg-emerald-950/30 px-3 py-1.5 text-xs text-emerald-400 font-medium hover:bg-emerald-900/40 transition-all cursor-pointer"
            title="Inspect Model Context Protocol telemetry"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <Terminal className="h-3.5 w-3.5 text-emerald-400" />
            <span className="hidden sm:inline">MCP Inspector</span>
          </button>

          {/* Navigation Items */}
          <nav className="flex items-center space-x-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center space-x-2 rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Calendar className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Agenda</span>
            </button>

            <button
              onClick={() => setActiveTab('contacts')}
              className={`flex items-center space-x-2 rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${
                activeTab === 'contacts'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Contacts Engine</span>
              {selectedContactName && (
                <span className="ml-1 rounded bg-blue-500/20 px-1.5 py-0.2 text-[10px] text-blue-300">
                  Active
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center space-x-2 rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${
                activeTab === 'settings'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Settings className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Preferences</span>
            </button>
          </nav>

        </div>

      </div>
    </header>
  );
};
