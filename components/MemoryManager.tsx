
import React from 'react';
import { MemoryEntry } from '../types';

interface MemoryManagerProps {
  memories: MemoryEntry[];
  onDelete: (id: string) => void;
  onClearAll: () => void;
  onClose: () => void;
}

export const MemoryManager: React.FC<MemoryManagerProps> = ({ memories, onDelete, onClearAll, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-2xl">🧠</span> Long-term Memory
            </h2>
            <p className="text-sm text-slate-500 mt-1">ChatMe learns from your interactions to provide personalized help.</p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {memories.length > 0 && (
            <div className="flex justify-end mb-2">
              <button 
                onClick={() => { if(confirm('Wipe all long-term memories?')) onClearAll(); }}
                className="text-xs font-bold text-red-500 hover:text-red-600 transition-colors uppercase tracking-tight flex items-center gap-1"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Clear All Knowledge
              </button>
            </div>
          )}
          
          {memories.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-400 italic">No memories stored yet. Start chatting to build context!</p>
            </div>
          ) : (
            memories.map(memory => (
              <div 
                key={memory.id} 
                className="group p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-700 flex justify-between items-start transition-all hover:shadow-md"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                      memory.category === 'preference' ? 'bg-purple-100 text-purple-600' :
                      memory.category === 'fact' ? 'bg-blue-100 text-blue-600' :
                      memory.category === 'interest' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                    }`}>
                      {memory.category}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      Updated {new Date(memory.lastUpdated).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-200">{memory.content}</p>
                </div>
                <button 
                  onClick={() => onDelete(memory.id)}
                  className="ml-4 p-1.5 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                  title="Remove memory"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-700">
          <p className="text-xs text-slate-500 leading-relaxed">
            Privacy Note: ChatMe summarizes your data for efficiency and privacy. 
            We do not store raw chat logs in the long-term memory system. 
            Deleting a memory item removes it permanently from future session context.
          </p>
        </div>
      </div>
    </div>
  );
};
