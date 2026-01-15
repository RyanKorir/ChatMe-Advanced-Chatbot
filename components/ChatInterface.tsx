
import React, { useState, useRef, useEffect } from 'react';
import { Message, ChatSession, UserProfile } from '../types';

interface ChatInterfaceProps {
  session: ChatSession | null;
  profile: UserProfile;
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  onToggleSidebar?: () => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ session, profile, onSendMessage, isLoading, onToggleSidebar }) => {
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [session?.messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const startVoiceInput = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.start();
    setIsListening(true);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(prev => prev + (prev ? ' ' : '') + transcript);
      setIsListening(false);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-white dark:bg-slate-900 transition-colors duration-300 overflow-hidden relative">
      {/* Mobile Header Toggle */}
      <div className="md:hidden p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <button onClick={onToggleSidebar} className="p-2 text-slate-500">
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
        </button>
        <span className="font-bold text-blue-600">ChatMe</span>
        <div className="w-10"></div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-8 space-y-8 max-w-3xl mx-auto w-full scrollbar-hide"
      >
        {!session || session.messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-80">
            <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-4xl animate-bounce">
              👋
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Hello User</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-sm">
                I'm your adaptive AI assistant. I'm currently set to <span className="text-blue-500 font-medium">{profile.tonePreference}</span> mode.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-md mt-8 px-4">
              {["Help me plan a trip", "Explain quantum physics", "Debug my code", "Write a professional email"].map(tip => (
                <button
                  key={tip}
                  onClick={() => onSendMessage(tip)}
                  className="text-left p-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl text-sm text-slate-600 dark:text-slate-300 hover:border-blue-300 dark:hover:border-blue-700 transition-all hover:shadow-sm"
                >
                  {tip}
                </button>
              ))}
            </div>
          </div>
        ) : (
          session.messages.map((m) => (
            <div 
              key={m.id} 
              className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'} group animate-in fade-in slide-in-from-bottom-2 duration-500`}
            >
              <div className={`max-w-[90%] sm:max-w-[85%] px-5 py-4 rounded-3xl shadow-sm relative ${
                m.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-100 dark:border-slate-700'
              }`}>
                <div className="prose prose-slate dark:prose-invert prose-sm max-w-none whitespace-pre-wrap leading-relaxed break-words">
                  {m.content}
                </div>
                
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-2">Sources Found</p>
                    <div className="flex flex-wrap gap-2">
                      {m.sources.map((s, i) => (
                        <a 
                          key={i} 
                          href={s.uri} 
                          target="_blank" 
                          rel="noreferrer"
                          className="text-[10px] bg-white dark:bg-slate-700 px-2 py-1 rounded border border-slate-200 dark:border-600 hover:border-blue-500 text-blue-500 truncate max-w-[120px] transition-colors"
                        >
                          {s.title}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <button 
                  onClick={() => copyToClipboard(m.content)}
                  className="hidden sm:block absolute -right-10 top-2 p-1.5 text-slate-300 hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-all"
                  title="Copy message"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                </button>
              </div>

              {m.role === 'assistant' && (
                <div className="flex items-center gap-2 mt-2 ml-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="text-slate-400 hover:text-blue-500 transition-colors">👍</button>
                  <button className="text-slate-400 hover:text-red-500 transition-colors">👎</button>
                  <span className="text-[10px] text-slate-400 ml-2">ChatMe v1.7</span>
                </div>
              )}
            </div>
          ))
        )}
        {isLoading && (
          <div className="flex items-center gap-2 text-slate-400 text-sm animate-pulse ml-2 py-4">
            <div className="flex space-x-1">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
            </div>
            <span className="ml-2 font-medium tracking-tight">Thinking...</span>
          </div>
        )}
      </div>

      <div className="p-4 sm:p-6 pt-2 bg-gradient-to-t from-white via-white to-transparent dark:from-slate-900 dark:via-slate-900">
        <form 
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto relative group mb-4"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isListening ? "Listening..." : "Message ChatMe..."}
            className={`w-full bg-slate-100 dark:bg-slate-800 border-2 ${isListening ? 'border-blue-500 animate-pulse' : 'border-transparent'} focus:border-blue-500 dark:focus:border-blue-600 rounded-2xl px-5 py-3 pr-24 text-slate-800 dark:text-white outline-none transition-all shadow-sm focus:shadow-xl focus:shadow-blue-500/10`}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={startVoiceInput}
              className={`p-2 rounded-xl transition-all ${isListening ? 'text-red-500 bg-red-50' : 'text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
              title="Voice Input"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
            </button>
            <button
              disabled={isLoading || !input.trim()}
              className="p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-500 disabled:opacity-30 disabled:hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
            </button>
          </div>
        </form>
        
        <div className="max-w-3xl mx-auto border-t border-slate-100 dark:border-slate-800 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 opacity-60">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
            © 2025 ChatMe • Powered by Gemini
          </p>
          <p className="text-[9px] text-slate-400 italic text-center sm:text-right">
            Self-Learning Mode Active • Ryan Korir Edition
          </p>
        </div>
      </div>
    </div>
  );
};
