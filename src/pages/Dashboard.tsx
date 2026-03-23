import React from 'react';
import { TrendingUp, Award, Code, FolderGit2, Sparkles, ArrowRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
  { name: 'Jan', score: 45 },
  { name: 'Feb', score: 52 },
  { name: 'Mar', score: 58 },
  { name: 'Apr', score: 65 },
  { name: 'May', score: 72 },
  { name: 'Jun', score: 78 },
  { name: 'Jul', score: 85 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-end mb-2">
        <div>
          <h1 className="text-3xl font-bold mb-2">Dashboard Overview</h1>
          <p className="text-slate-400">Track your career progression and skills over time.</p>
        </div>
        <button className="btn-glow">
          Analyze New Skills
          <ArrowRight size={18} />
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <TrendingUp className="text-blue-400" size={24} />
            </div>
            <span className="text-success text-sm font-medium flex items-center">+12%</span>
          </div>
          <h3 className="text-slate-400 text-sm font-medium mb-1">Skill Score</h3>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-white">85</span>
            <span className="text-slate-500 text-sm mb-1">/ 100</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 mt-4">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-1.5 rounded-full" style={{ width: '85%' }}></div>
          </div>
        </div>

        <div className="glass-card p-5">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-purple-500/10 rounded-lg">
              <Award className="text-purple-400" size={24} />
            </div>
          </div>
          <h3 className="text-slate-400 text-sm font-medium mb-1">Industry Readiness</h3>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-white">72%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 mt-4">
            <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: '72%' }}></div>
          </div>
        </div>

        <div className="glass-card p-5">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-emerald-500/10 rounded-lg">
              <Code className="text-emerald-400" size={24} />
            </div>
          </div>
          <h3 className="text-slate-400 text-sm font-medium mb-1">Total Skills</h3>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-white">24</span>
            <span className="text-emerald-400 text-sm mb-1 font-medium">+3 this month</span>
          </div>
        </div>

        <div className="glass-card p-5">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-amber-500/10 rounded-lg">
              <FolderGit2 className="text-amber-400" size={24} />
            </div>
          </div>
          <h3 className="text-slate-400 text-sm font-medium mb-1">Projects Count</h3>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-white">6</span>
          </div>
          <p className="text-amber-400 text-xs mt-3 flex items-center gap-1 font-medium">
            Needs 2 more for senior roles
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4">
        {/* Growth Chart */}
        <div className="glass-card p-6 lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold">Growth Analytics</h3>
            <select className="bg-slate-800 border border-slate-700 text-sm rounded-lg px-3 py-1.5 outline-none">
              <option>Last 6 Months</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '0.5rem', color: '#fff' }}
                  itemStyle={{ color: '#60a5fa' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  dot={{ r: 4, strokeWidth: 2, fill: '#0f172a' }} 
                  activeDot={{ r: 6, strokeWidth: 2, stroke: '#8b5cf6', fill: '#0f172a' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insights */}
        <div className="glass-card p-6 flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-[50px] rounded-full pointer-events-none"></div>
          
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="text-purple-400" size={20} />
            <h3 className="text-lg font-bold gradient-text">AI Insights</h3>
          </div>

          <div className="flex flex-col gap-4 flex-1">
            <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-purple-500/30 transition-colors">
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-success mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-sm font-medium text-slate-200 mb-1">Strong Progress</h4>
                  <p className="text-xs text-slate-400">You improved in React and Frontend fundamentals significantly this month.</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-blue-500/30 transition-colors">
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-warning mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-sm font-medium text-slate-200 mb-1">Skill Gap Detected</h4>
                  <p className="text-xs text-slate-400">You lack DSA and System Design concepts required for top-tier companies.</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-amber-500/30 transition-colors">
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-sm font-medium text-slate-200 mb-1">Project Recommendation</h4>
                  <p className="text-xs text-slate-400">Build 2 strong full-stack projects to reach the 85% industry readiness threshold.</p>
                </div>
              </div>
            </div>
          </div>
          
          <button className="w-full mt-4 btn-secondary text-sm py-2">
            View Full Analysis
          </button>
        </div>
      </div>
    </div>
  );
};
