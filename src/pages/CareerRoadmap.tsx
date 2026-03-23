import React from 'react';
import { 
  CheckCircle2, 
  Circle, 
  BookOpen, 
  Code, 
  Target, 
  Award, 
  ArrowRight, 
  Briefcase,
  ExternalLink,
  Flame
} from 'lucide-react';

const roadmapData = [
  {
    stage: 1,
    title: "Master Frontend Fundamentals",
    status: "completed",
    duration: "Completed",
    icon: <CheckCircle2 className="text-emerald-400 mt-1" size={24} />,
    color: "emerald",
    items: [
      { name: "Advanced Responsive Design", completed: true },
      { name: "CSS Modules & Tailwind", completed: true },
      { name: "Deep dive into React Hooks", completed: true }
    ]
  },
  {
    stage: 2,
    title: "TypeScript & State Management",
    status: "in-progress",
    duration: "Current Focus - 2 Weeks",
    icon: <Flame className="text-orange-400 mt-1" size={24} fill="currentColor" fillOpacity={0.2} />,
    color: "orange",
    items: [
      { name: "Interfaces and Generics in TS", completed: true },
      { name: "Zustand & Redux Toolkit", completed: false },
      { name: "Type-safe API fetching", completed: false }
    ],
    active: true
  },
  {
    stage: 3,
    title: "Backend & Systems",
    status: "locked",
    duration: "Upcoming - 4 Weeks",
    icon: <Circle className="text-slate-600 mt-1" size={24} />,
    color: "blue",
    items: [
      { name: "Node.js & Express APIs", completed: false },
      { name: "Database Schema Design (MongoDB/SQL)", completed: false },
      { name: "Authentication (JWT & OAuth)", completed: false }
    ]
  },
  {
    stage: 4,
    title: "Advanced Frameworks & Deployment",
    status: "locked",
    duration: "Upcoming - 3 Weeks",
    icon: <Circle className="text-slate-600 mt-1" size={24} />,
    color: "purple",
    items: [
      { name: "Next.js App Router (SSR/SSG)", completed: false },
      { name: "Docker basics & CI/CD", completed: false },
      { name: "AWS / Vercel Deployments", completed: false }
    ]
  }
];

export const CareerRoadmap: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto pb-12">
      {/* Header Section */}
      <div className="glass-card p-8 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full"></div>
        <div className="flex items-start justify-between relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400 border border-blue-500/30">
                <Target size={24} />
              </div>
              <h1 className="text-3xl font-bold gradient-text">Your Career Roadmap</h1>
            </div>
            <p className="text-slate-400 max-w-xl">
              Based on your AI analysis, we've generated a personalized path to help you transition from Frontend Developer to <span className="text-white font-medium">Full Stack Engineer</span>.
            </p>
          </div>
          <div className="hidden md:flex flex-col items-end">
            <span className="text-sm text-slate-400 mb-1">Target Role Readiness</span>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-white">65%</span>
              <span className="text-emerald-400 text-sm mb-1">+12% this month</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Projects Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-card p-6 border-l-4 border-l-purple-500 hover:border-l-purple-400 transition-colors">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2 text-purple-400 font-medium">
              <Code size={18} />
              Featured Project to Build
            </div>
            <span className="badge-warning">High Priority</span>
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Full-Stack E-commerce Platform</h3>
          <p className="text-sm text-slate-400 mb-4">
            Build a complete store with Next.js, Stripe, and PostgreSQL to master backend fundamentals and complex state.
          </p>
          <button className="text-sm text-purple-400 flex items-center gap-1 hover:gap-2 transition-all">
            View Project Brief <ArrowRight size={14} />
          </button>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-blue-500 hover:border-l-blue-400 transition-colors">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2 text-blue-400 font-medium">
              <Award size={18} />
              Certification Goal
            </div>
          </div>
          <h3 className="text-lg font-bold text-white mb-2">AWS Certified Developer</h3>
          <p className="text-sm text-slate-400 mb-4">
            Validating your cloud deployment skills will significantly boost your profile for Full Stack roles.
          </p>
          <button className="text-sm text-blue-400 flex items-center gap-1 hover:gap-2 transition-all">
            Explore Study Guide <ExternalLink size={14} />
          </button>
        </div>
      </div>

      {/* Main Roadmap Timeline */}
      <div className="glass-card p-8 mt-4 relative">
        <h2 className="text-xl font-bold mb-8 flex items-center gap-2">
          <Briefcase className="text-slate-400" size={20} />
          Step-by-Step Learning Path
        </h2>

        <div className="relative pl-4 md:pl-0">
          {/* Vertical Track Line */}
          <div className="absolute left-[31px] md:left-[43px] top-6 bottom-12 w-0.5 bg-slate-800"></div>

          <div className="space-y-12">
            {roadmapData.map((stage, idx) => (
              <div key={idx} className="relative flex flex-col md:flex-row gap-6 md:gap-8 group">
                
                {/* Timeline Icon */}
                <div className="flex-shrink-0 relative z-10 bg-[#0B1120] w-16 h-16 rounded-full border border-slate-800 flex items-center justify-center -ml-4 md:ml-0 group-hover:border-slate-600 transition-colors">
                  {stage.icon}
                </div>

                {/* Content Card */}
                <div className={`flex-1 p-6 rounded-2xl border transition-all duration-300 ${
                  stage.active 
                    ? 'bg-slate-800/50 border-orange-500/30 shadow-[0_0_30px_-5px_rgba(249,115,22,0.15)]' 
                    : stage.status === 'completed' 
                      ? 'bg-slate-900/50 border-emerald-500/20 opacity-80'
                      : 'bg-slate-900/30 border-slate-800 opacity-60 hover:opacity-100 hover:border-slate-700'
                }`}>
                  
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          stage.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400' :
                          stage.active ? 'bg-orange-500/10 text-orange-400' :
                          'bg-slate-800 text-slate-400'
                        }`}>
                          Phase {stage.stage}
                        </span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <BookOpen size={12} />
                          {stage.duration}
                        </span>
                      </div>
                      <h3 className={`text-xl font-bold ${stage.active ? 'text-white' : 'text-slate-200'}`}>
                        {stage.title}
                      </h3>
                    </div>
                    
                    {stage.active && (
                      <button className="btn-glow text-xs py-1.5 px-3 whitespace-nowrap">
                        Resume Learning
                      </button>
                    )}
                  </div>

                  <div className="space-y-3 mt-6">
                    {stage.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-start gap-3">
                        <div className="mt-0.5">
                          {item.completed ? (
                            <CheckCircle2 className="text-emerald-500" size={16} />
                          ) : (
                            <Circle className="text-slate-600" size={16} />
                          )}
                        </div>
                        <span className={`text-sm ${item.completed ? 'text-slate-400 line-through decoration-slate-600' : 'text-slate-300'}`}>
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};
