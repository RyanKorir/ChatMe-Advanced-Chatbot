
import React, { useState } from 'react';
import { ChatSession } from '../types';

interface SidebarProps {
  sessions: ChatSession[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onDeleteSession: (id: string) => void;
  onNewChat: () => void;
  onOpenMemory: () => void;
  onOpenSettings: () => void;
  onOpenAbout: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  isVisible?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  sessions, 
  activeId, 
  onSelect, 
  onDeleteSession,
  onNewChat, 
  onOpenMemory,
  onOpenSettings,
  onOpenAbout,
  isDarkMode,
  toggleTheme,
  isVisible = true
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSessions = sessions.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isVisible) return null;

  return (
    <div className="w-full sm:w-72 h-full flex flex-col bg-slate-900 text-slate-200 border-r border-slate-800 z-40 fixed inset-0 sm:relative">
      <div className="p-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          ChatMe
        </h1>
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
          title="Toggle Theme"
        >
          {isDarkMode ? '🌙' : '☀️'}
        </button>
      </div>

      <button
        onClick={onNewChat}
        className="mx-4 mb-4 flex items-center justify-center gap-2 py-3 px-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-medium transition-all shadow-lg shadow-blue-900/20"
      >
        <span className="text-xl">+</span> New Chat
      </button>

      <div className="px-4 mb-6">
        <div className="relative group">
          <input 
            type="text" 
            placeholder="Search chats..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800/50 border border-slate-700 rounded-lg py-2 px-3 pl-9 text-xs text-slate-300 outline-none focus:border-blue-500 transition-all"
          />
          <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 pb-4">
        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">Recent Chats</h2>
        <div className="space-y-1">
          {filteredSessions.map(session => (
            <div key={session.id} className="group relative">
              <button
                onClick={() => onSelect(session.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors flex flex-col gap-0.5 pr-10 ${
                  activeId === session.id ? 'bg-slate-800 text-white' : 'hover:bg-slate-800/50 text-slate-400'
                }`}
              >
                <span className="truncate font-medium">{session.title}</span>
                <span className="text-[10px] opacity-50">
                  {new Date(session.createdAt).toLocaleDateString()}
                </span>
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onDeleteSession(session.id); }}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
                title="Delete Chat"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))}
          {filteredSessions.length === 0 && (
            <p className="text-xs text-slate-600 px-2 italic">
              {searchQuery ? 'No matching chats' : 'No history yet'}
            </p>
          )}
        </div>
      </div>

      <div className="p-4 border-t border-slate-800 space-y-2">
        <button
          onClick={onOpenMemory}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-slate-800 transition-colors"
        >
          <span className="text-lg">🧠</span>
          <span>Manage Memory</span>
        </button>
        <button
          onClick={onOpenSettings}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-slate-800 transition-colors"
        >
          <span className="text-lg">⚙️</span>
          <span>User Settings</span>
        </button>
        <button
          onClick={onOpenAbout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-slate-800 transition-colors"
        >
          <span className="text-lg">ℹ️</span>
          <span>About ChatMe</span>
        </button>
        <div className="px-3 py-2 bg-slate-800/50 rounded-lg">
          <p className="text-[10px] text-slate-400">Model: Gemini 3 Pro</p>
        </div>
      </div>
    </div>
  );
};
