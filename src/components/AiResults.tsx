import React from 'react';
import { Target, AlertCircle, CheckCircle2, BookOpen, User, Building, ExternalLink, ArrowRight } from 'lucide-react';

interface AiResultsProps {
  onNavigate?: (path: string) => void;
}

export const AiResults: React.FC<AiResultsProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col gap-6 animate-fade-in mt-8">
      <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
        <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
          <Target className="text-blue-400" size={20} />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Analysis Results</h2>
          <p className="text-slate-400 text-sm">AI has evaluated your profile against industry standards.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Score & Missing Skills */}
        <div className="flex flex-col gap-6 lg:col-span-1">
          <div className="glass-card p-6 flex flex-col items-center text-center">
            <h3 className="text-slate-300 font-medium mb-4">Overall Score</h3>
            
            {/* Circular Progress (Using standard CSS since Recharts pie might be overkill here) */}
            <div className="relative w-40 h-40 mb-4">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle 
                  cx="50" cy="50" r="45" 
                  fill="transparent" 
                  stroke="rgba(30, 41, 59, 0.8)" 
                  strokeWidth="8" 
                />
                <circle 
                  cx="50" cy="50" r="45" 
                  fill="transparent" 
                  stroke="url(#gradient)" 
                  strokeWidth="8" 
                  strokeDasharray="282.7" 
                  strokeDashoffset="70" 
                  strokeLinecap="round" 
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-white">75</span>
                <span className="text-xs text-slate-400">/ 100</span>
              </div>
            </div>
            
            <p className="text-sm text-slate-400">Your profile aligns well with <span className="text-white font-medium">Frontend Developer</span> roles.</p>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle size={18} className="text-amber-400" />
              <h3 className="font-semibold text-slate-200">Missing Core Skills</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="badge-warning">TypeScript</span>
              <span className="badge-warning">Next.js</span>
              <span className="badge-warning">System Design</span>
              <span className="badge-warning">AWS</span>
            </div>
          </div>
        </div>

        {/* Roadmap & Suggestions */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="glass-card p-6 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[80px] rounded-full pointer-events-none"></div>

            <div className="flex items-center gap-2 mb-6">
              <User size={20} className="text-blue-400" />
              <h3 className="font-semibold text-lg text-white">Suggested Roles</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-800/50 border border-blue-500/20 rounded-xl p-4 hover:border-blue-500/50 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-blue-100">Frontend Developer</h4>
                  <span className="text-xs font-bold bg-blue-500/20 text-blue-400 px-2 py-1 rounded-md">90% Match</span>
                </div>
                <p className="text-xs text-slate-400 mb-3">Strong React and CSS skills. Needs TypeScript to be fully ready.</p>
                <div 
                  className="text-xs text-blue-400 flex items-center gap-1 group-hover:gap-2 transition-all"
                  onClick={(e) => { e.stopPropagation(); onNavigate?.('roadmap'); }}
                >
                  View Path <ExternalLink size={12} />
                </div>
              </div>

              <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4 hover:border-purple-500/50 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-slate-200">Full Stack Developer</h4>
                  <span className="text-xs font-bold bg-purple-500/20 text-purple-400 px-2 py-1 rounded-md">65% Match</span>
                </div>
                <p className="text-xs text-slate-400 mb-3">Needs stronger backend and database design knowledge.</p>
                <div 
                  className="text-xs text-purple-400 flex items-center gap-1 group-hover:gap-2 transition-all"
                  onClick={(e) => { e.stopPropagation(); onNavigate?.('roadmap'); }}
                >
                  View Path <ExternalLink size={12} />
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 flex-1">
            <div className="flex items-center gap-2 mb-6">
              <BookOpen size={20} className="text-emerald-400" />
              <h3 className="font-semibold text-lg text-white">Learning Roadmap</h3>
            </div>

            <div className="relative pl-6 border-l-2 border-slate-800 space-y-8">
              <div className="relative">
                <div className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-emerald-500 border-4 border-[#0f172a]"></div>
                <h4 className="font-medium text-emerald-400 mb-1">Step 1: Master TypeScript</h4>
                <p className="text-sm text-slate-400">Migrate an existing JS project to TS. Focus on Interfaces and Generics.</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-blue-500 border-4 border-[#0f172a]"></div>
                <h4 className="font-medium text-blue-400 mb-1">Step 2: Learn Next.js App Router</h4>
                <p className="text-sm text-slate-400">Understand SSR, RSC, and routing. Build a simple blog or dashboard.</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-slate-700 border-4 border-[#0f172a]"></div>
                <h4 className="font-medium text-slate-300 mb-1">Step 3: State Management</h4>
                <p className="text-sm text-slate-500">Learn Zustand or Redux Toolkit for complex application state.</p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800 flex justify-end">
              <button 
                onClick={() => onNavigate?.('roadmap')}
                className="btn-glow text-sm px-6 py-2"
              >
                Generate Detailed Roadmap <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
