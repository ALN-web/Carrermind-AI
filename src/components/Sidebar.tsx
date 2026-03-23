import React from 'react';
import { 
  LayoutDashboard, 
  Target, 
  Map, 
  FileText, 
  History, 
  Settings,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const mainNav = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'analyze', label: 'Analyze Skills', icon: Target },
  { id: 'roadmap', label: 'Career Roadmap', icon: Map },
  { id: 'resume', label: 'Resume Analyzer', icon: FileText },
  { id: 'memory', label: 'Career Memory', icon: History },
];

const preferencesNav = [
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({ currentPath, onNavigate }) => {
  return (
    <div className="sidebar glass-panel flex flex-col h-full bg-[#09090b]/95">
      {/* Brand Header */}
      <div className="p-6 mb-2 flex items-center justify-between">
        <h1 className="text-xl font-bold flex items-center gap-2 text-white">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 border border-blue-400/30">
            <Sparkles size={16} className="text-white" />
          </div>
          CareerMind
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 text-xs font-bold tracking-widest ml-1 uppercase">
            AI
          </span>
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 custom-scrollbar">
        {/* Main Menu */}
        <div className="mb-6">
          <p className="px-4 text-xs font-semibold text-slate-500 tracking-wider mb-3 uppercase">
            Menu
          </p>
          <nav className="flex flex-col gap-1">
            {mainNav.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 w-full text-left outline-none
                    ${isActive 
                      ? 'bg-blue-500/10 text-white' 
                      : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                    }
                  `}
                >
                  <div className={`flex items-center justify-center transition-colors duration-300 ${isActive ? 'text-blue-400' : 'text-slate-500'}`}>
                    <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                  </div>
                  <span className={`text-sm tracking-wide ${isActive ? 'font-medium' : 'font-normal'}`}>
                    {item.label}
                  </span>
                  
                  {isActive && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Preferences */}
        <div className="mb-6">
          <p className="px-4 text-xs font-semibold text-slate-500 tracking-wider mb-3 uppercase">
            Preferences
          </p>
          <nav className="flex flex-col gap-1">
            {preferencesNav.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 w-full text-left outline-none
                    ${isActive 
                      ? 'bg-blue-500/10 text-white' 
                      : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                    }
                  `}
                >
                  <div className={`flex items-center justify-center transition-colors duration-300 ${isActive ? 'text-blue-400' : 'text-slate-500'}`}>
                    <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                  </div>
                  <span className={`text-sm tracking-wide ${isActive ? 'font-medium' : 'font-normal'}`}>
                    {item.label}
                  </span>
                  
                  {isActive && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Footer Pro Upgrade */}
      <div className="p-4 mt-auto border-t border-white/5 bg-gradient-to-t from-slate-900/50 to-transparent">
        <div className="relative overflow-hidden rounded-2xl p-4 bg-gradient-to-br from-indigo-500/10 to-purple-500/5 border border-indigo-500/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] group cursor-pointer transition-all hover:border-indigo-500/40 hover:shadow-[0_8px_24px_-4px_rgba(99,102,241,0.2)]">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/20 blur-[30px] rounded-full pointer-events-none transition-all group-hover:bg-indigo-500/30"></div>
          
          <div className="flex items-center gap-3 mb-3 relative z-10">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
              <Sparkles size={14} className="text-white" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-white leading-tight">CareerMind Pro</h4>
              <p className="text-[10px] text-indigo-300/80 font-medium tracking-wide uppercase mt-0.5">Unlock All AI</p>
            </div>
          </div>
          <p className="text-xs text-slate-400 mb-4 relative z-10 leading-relaxed">
            Get personalized interview prep and advanced skill roadmaps.
          </p>
          <button className="w-full py-2 bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-semibold rounded-lg transition-colors shadow-lg shadow-indigo-500/25 relative z-10">
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  );
};
