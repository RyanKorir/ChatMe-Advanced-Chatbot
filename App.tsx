
import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatInterface } from './components/ChatInterface';
import { MemoryManager } from './components/MemoryManager';
import { SettingsModal } from './components/SettingsModal';
import { AboutModal } from './components/AboutModal';
import { AppState, ChatSession, Message, MemoryEntry, UserProfile } from './types';
import { getChatResponse, extractMemories } from './services/geminiService';

const STORAGE_KEY = 'chatme_state_v1.3';

const INITIAL_PROFILE: UserProfile = {
  name: 'Ryan Korir',
  tonePreference: 'friendly',
  expertiseLevel: 'intermediate'
};

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    return {
      sessions: [],
      activeSessionId: null,
      memories: [],
      profile: INITIAL_PROFILE,
      isDarkMode: false
    };
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isMemoryOpen, setIsMemoryOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isSidebarVisible, setIsSidebarVisible] = useState(window.innerWidth >= 768);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (state.isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state]);

  const activeSession = state.sessions.find(s => s.id === state.activeSessionId) || null;

  const handleNewChat = useCallback(() => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: 'New Conversation',
      messages: [],
      createdAt: Date.now()
    };
    setState(prev => ({
      ...prev,
      sessions: [newSession, ...prev.sessions],
      activeSessionId: newSession.id
    }));
    if (window.innerWidth < 768) setIsSidebarVisible(false);
  }, []);

  const handleDeleteSession = (id: string) => {
    setState(prev => ({
      ...prev,
      sessions: prev.sessions.filter(s => s.id !== id),
      activeSessionId: prev.activeSessionId === id ? null : prev.activeSessionId
    }));
  };

  const handleSendMessage = async (content: string) => {
    let currentId = state.activeSessionId;
    
    if (!currentId) {
      const newSession: ChatSession = {
        id: Date.now().toString(),
        title: content.slice(0, 30),
        messages: [],
        createdAt: Date.now()
      };
      setState(prev => ({
        ...prev,
        sessions: [newSession, ...prev.sessions],
        activeSessionId: newSession.id
      }));
      currentId = newSession.id;
    }

    const userMsg: Message = {
      id: Math.random().toString(),
      role: 'user',
      content,
      timestamp: Date.now()
    };

    setState(prev => ({
      ...prev,
      sessions: prev.sessions.map(s => 
        s.id === currentId 
          ? { 
              ...s, 
              messages: [...s.messages, userMsg], 
              title: s.messages.length === 0 ? content.slice(0, 30) : s.title 
            }
          : s
      )
    }));

    setIsLoading(true);

    const sessionToUpdate = state.sessions.find(s => s.id === currentId) || { messages: [] };
    const history = [...sessionToUpdate.messages, userMsg];
    
    const { text, sources } = await getChatResponse(history, state.memories, state.profile);

    const assistantMsg: Message = {
      id: Math.random().toString(),
      role: 'assistant',
      content: text,
      timestamp: Date.now(),
      sources
    };

    setState(prev => ({
      ...prev,
      sessions: prev.sessions.map(s => 
        s.id === currentId 
          ? { ...s, messages: [...s.messages, assistantMsg] }
          : s
      )
    }));
    
    setIsLoading(false);

    const newMemoryParts = await extractMemories([...history, assistantMsg]);
    if (newMemoryParts.length > 0) {
      const newMemories: MemoryEntry[] = newMemoryParts.map(part => ({
        id: Math.random().toString(),
        category: (part.category as any) || 'fact',
        content: part.content || '',
        relevanceScore: 1,
        lastUpdated: Date.now()
      }));

      setState(prev => {
        const filtered = newMemories.filter(nm => !prev.memories.some(pm => pm.content.toLowerCase() === nm.content.toLowerCase()));
        return {
          ...prev,
          memories: [...prev.memories, ...filtered].slice(-50)
        };
      });
    }
  };

  const selectSession = (id: string) => {
    setState(prev => ({ ...prev, activeSessionId: id }));
    if (window.innerWidth < 768) setIsSidebarVisible(false);
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 dark:bg-slate-950 overflow-hidden font-sans relative">
      <Sidebar 
        isVisible={isSidebarVisible}
        sessions={state.sessions}
        activeId={state.activeSessionId}
        onSelect={selectSession}
        onDeleteSession={handleDeleteSession}
        onNewChat={handleNewChat}
        onOpenMemory={() => setIsMemoryOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
        isDarkMode={state.isDarkMode}
        toggleTheme={() => setState(prev => ({ ...prev, isDarkMode: !prev.isDarkMode }))}
      />
      
      {/* Mobile Backdrop for Sidebar */}
      {isSidebarVisible && window.innerWidth < 768 && (
        <div 
          className="fixed inset-0 bg-black/50 z-30" 
          onClick={() => setIsSidebarVisible(false)}
        />
      )}

      <main className="flex-1 relative flex flex-col min-w-0">
        <ChatInterface 
          session={activeSession}
          profile={state.profile}
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          onToggleSidebar={() => setIsSidebarVisible(!isSidebarVisible)}
        />
      </main>

      {isMemoryOpen && (
        <MemoryManager 
          memories={state.memories}
          onDelete={(id) => setState(prev => ({ ...prev, memories: prev.memories.filter(m => m.id !== id) }))}
          onClearAll={() => setState(prev => ({ ...prev, memories: [] }))}
          onClose={() => setIsMemoryOpen(false)}
        />
      )}

      {isSettingsOpen && (
        <SettingsModal 
          profile={state.profile}
          onUpdate={(profile) => setState(prev => ({ ...prev, profile }))}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}

      {isAboutOpen && (
        <AboutModal onClose={() => setIsAboutOpen(false)} />
      )}
    </div>
  );
};

export default App;
