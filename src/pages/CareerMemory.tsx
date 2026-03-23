import React, { useState } from 'react';
import { Calendar, TrendingUp, Activity, Star } from 'lucide-react';

const memoryData = [
  {
    id: 1,
    date: 'Oct 15, 2023',
    score: 65,
    skills: ['HTML', 'CSS', 'JavaScript'],
    newSkills: ['JavaScript'],
    projects: 2,
    internships: 0,
    insight: 'Good foundation but needs framework experience.'
  },
  {
    id: 2,
    date: 'Dec 02, 2023',
    score: 72,
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    newSkills: ['React'],
    projects: 3,
    internships: 1,
    insight: 'React improved profile significantly. Focus on state management next.'
  },
  {
    id: 3,
    date: 'Feb 18, 2024',
    score: 78,
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'],
    newSkills: ['TypeScript'],
    projects: 4,
    internships: 2,
    insight: 'TypeScript addition shows maturity. Build a full-stack app.'
  },
  {
    id: 4,
    date: 'Today',
    score: 85,
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Node.js', 'Next.js'],
    newSkills: ['Node.js', 'Next.js'],
    projects: 6,
    internships: 3,
    insight: 'Excellent progress into full-stack territory. Ready for mid-level frontend or junior full-stack roles.'
  }
].reverse(); // Show latest first

export const CareerMemory: React.FC = () => {
  const [selectedId, setSelectedId] = useState(memoryData[0].id);
  const selectedMemory = memoryData.find(m => m.id === selectedId) || memoryData[0];
  
  // Find previous memory for comparison
  const selectedIndex = memoryData.findIndex(m => m.id === selectedId);
  const prevMemory = selectedIndex < memoryData.length - 1 ? memoryData[selectedIndex + 1] : null;

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex justify-between items-end mb-2">
        <div>
          <h1 className="text-3xl font-bold mb-2">Career Memory</h1>
          <p className="text-slate-400">Your historical skill analysis and progression timeline.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-200px)] min-h-[600px]">
        {/* Left Timeline Panel */}
        <div className="lg:w-1/3 glass-card flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-700 bg-slate-800/50">
            <h3 className="font-semibold text-slate-200 flex items-center gap-2">
              <Activity size={18} className="text-blue-400" />
              Analysis Timeline
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {memoryData.map((item, index) => {
              const isSelected = item.id === selectedId;
              const isLast = index === memoryData.length - 1;
              
              return (
                <div key={item.id} className="relative">
                  {/* Connection Line */}
                  {!isLast && <div className="absolute left-[19px] top-10 bottom-[-24px] w-0.5 bg-gradient-to-b from-blue-500/20 to-transparent"></div>}
                  
                  <button 
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full flex items-start p-3 rounded-2xl transition-all text-left relative z-10
                      ${isSelected ? 'bg-white/5 border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]' : 'hover:bg-white/5 border border-transparent'}
                    `}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 mr-3
                      ${isSelected ? 'bg-blue-900 border-2 border-blue-400 text-blue-400' : 'bg-slate-800 border border-slate-600 text-slate-400'}`}
                    >
                      <Calendar size={16} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-1">
                        <span className={`font-semibold text-sm ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                          {item.date}
                        </span>
                        <div className={`text-xs px-2 py-0.5 rounded-full font-bold
                          ${isSelected ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'}`}>
                          {item.score}
                        </div>
                      </div>
                      <p className={`text-xs truncate ${isSelected ? 'text-blue-200' : 'text-slate-500'}`}>
                        {item.skills.slice(0, 3).join(', ')}...
                      </p>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Detail Panel */}
        <div className="lg:w-2/3 glass-card flex flex-col p-6 overflow-y-auto">
          {selectedMemory ? (
            <div className="animate-fade-in relative">
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 blur-[60px] rounded-full pointer-events-none"></div>
              
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-2xl font-bold mb-1">Snapshot Details</h2>
                  <p className="text-slate-400 text-sm flex items-center gap-2">
                    <Calendar size={14} /> Recorded on {selectedMemory.date}
                  </p>
                </div>
                
                <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/50 border border-slate-700 text-center min-w-[100px]">
                  <span className="text-xs text-slate-400 mb-1">Skill Score</span>
                  <span className="text-3xl font-bold gradient-text">{selectedMemory.score}</span>
                </div>
              </div>

              {/* Comparison Section */}
              {prevMemory && (
                <div className="mb-8 p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
                  <h3 className="font-medium text-blue-400 flex items-center gap-2 mb-4 text-sm uppercase tracking-wide">
                    <TrendingUp size={16} /> Progress Since Last Record
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800">
                      <span className="text-xs text-slate-500 block mb-1">Score Change</span>
                      <span className="text-lg font-bold text-emerald-400">
                        +{selectedMemory.score - prevMemory.score} points
                      </span>
                    </div>
                    <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800 md:col-span-2">
                      <span className="text-xs text-slate-500 block mb-1">New Skills Acquired</span>
                      <div className="flex flex-wrap gap-1">
                        {selectedMemory.newSkills.map(skill => (
                          <span key={skill} className="text-xs px-2 py-1 bg-emerald-500/10 text-emerald-400 rounded-md border border-emerald-500/20">
                            +{skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="font-semibold text-slate-200 mb-4 border-b border-slate-800 pb-2">Full Skill List</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedMemory.skills.map(skill => (
                      <span key={skill} className="badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-slate-200 mb-4 border-b border-slate-800 pb-2">Experience</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-slate-800/30 rounded-lg">
                      <span className="text-slate-300">Total Projects</span>
                      <span className="font-bold text-white bg-slate-700 w-8 h-8 rounded-full flex items-center justify-center">
                        {selectedMemory.projects}
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-800/30 rounded-lg">
                      <span className="text-slate-300">Internships</span>
                      <span className="font-bold text-white bg-slate-700 w-8 h-8 rounded-full flex items-center justify-center">
                        {selectedMemory.internships}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 relative overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-[40px] rounded-full pointer-events-none"></div>
                <Star size={24} className="text-indigo-400 absolute top-4 right-4 opacity-20" />
                <h3 className="font-semibold text-indigo-300 mb-2 relative z-10">Historical AI Insight</h3>
                <p className="text-slate-300 text-sm leading-relaxed relative z-10">
                  "{selectedMemory.insight}"
                </p>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-500">
              Select a memory from the timeline.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
