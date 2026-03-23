import React from 'react';
import { Bell, Search, User } from 'lucide-react';

interface TopbarProps {
  userName: string;
}

export const Topbar: React.FC<TopbarProps> = ({ userName }) => {
  return (
    <header className="topbar">
      <div className="flex items-center">
        <h2 className="text-lg font-medium text-slate-200">
          Welcome back, <span className="text-white font-semibold">{userName}</span> 👋
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative group">
          <button className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-800/50 border border-slate-700/50 text-slate-300 hover:text-white transition-colors">
            <Bell size={18} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border border-slate-900"></span>
          </button>
        </div>

        <div className="flex items-center gap-3 pl-4 border-l border-slate-700/50">
          <div className="text-right hidden md:block">
            <p className="text-sm font-medium text-white">{userName}</p>
            <p className="text-xs text-slate-400">Software Engineer</p>
          </div>
          <button className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-0.5">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
              <User size={18} className="text-slate-300" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
