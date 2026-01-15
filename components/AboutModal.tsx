
import React from 'react';

interface AboutModalProps {
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-800 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            ℹ️ About ChatMe
          </h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <h3 className="font-bold text-blue-600 dark:text-blue-400">Project Overview</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              ChatMe is a high-performance AI assistant built to be truly adaptive. Unlike standard bots, it remembers your preferences and projects to provide context-aware support.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-blue-600 dark:text-blue-400">Credits</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Designed and Architected by <span className="font-bold text-slate-900 dark:text-white">Ryan Korir</span>.
            </p>
            <p className="text-[11px] text-slate-500 italic">
              Powered by Google Gemini 3 Pro and Gemini 3 Flash models.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
             <h4 className="text-[10px] uppercase font-bold text-slate-400 mb-1">Architecture</h4>
             <p className="text-[11px] text-slate-500">
               React 19 + TypeScript • Tailwind CSS • Google GenAI SDK • ESM Module System
             </p>
          </div>
        </div>

        <div className="p-6 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-700">
          <button 
            onClick={onClose}
            className="w-full py-3 bg-slate-800 dark:bg-slate-700 text-white rounded-xl font-bold hover:bg-slate-700 dark:hover:bg-slate-600 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
