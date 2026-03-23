import React, { useState } from 'react';
import { Target, Plus, X, Briefcase, GraduationCap, Loader2, Sparkles } from 'lucide-react';
import { AiResults } from '../components/AiResults';

interface AnalyzeSkillsProps {
  onNavigate?: (path: string) => void;
}

export const AnalyzeSkills: React.FC<AnalyzeSkillsProps> = ({ onNavigate }) => {
  const [skillInput, setSkillInput] = useState('');
  const [skills, setSkills] = useState(['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind']);
  
  const [projects, setProjects] = useState([{ name: 'E-commerce App', tech: 'MERN Stack' }]);
  const [internships, setInternships] = useState([{ company: 'TechCorp', role: 'Frontend Intern', status: 'Selected' }]);
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleAddSkill = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      e.preventDefault();
      if (!skills.includes(skillInput.trim())) {
        setSkills([...skills, skillInput.trim()]);
      }
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const addProject = () => {
    setProjects([...projects, { name: '', tech: '' }]);
  };

  const addInternship = () => {
    setInternships([...internships, { company: '', role: '', status: 'Applied' }]);
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setShowResults(false);
    
    // Simulate API call
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
      
      // Scroll to results smoothly
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: 'smooth'
      });
    }, 2000);
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold mb-2">Analyze Your Skills</h1>
        <p className="text-slate-400">Provide your current profile details and let CareerMind AI evaluate your industry readiness.</p>
      </div>

      <div className="glass-card p-6 md:p-8">
        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
          
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="input-label">Full Name</label>
              <input type="text" className="input-glass" placeholder="John Doe" defaultValue="Alex React" />
            </div>
            <div>
              <label className="input-label">Branch / Major</label>
              <input type="text" className="input-glass" placeholder="Computer Science" defaultValue="Computer Science" />
            </div>
          </div>

          {/* Skills Tags */}
          <div>
            <label className="input-label flex items-center gap-2">
              <Target size={16} className="text-blue-400" />
              Technical Skills
            </label>
            <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800 focus-within:border-blue-500/50 transition-colors">
              <div className="flex flex-wrap gap-2 mb-3">
                {skills.map(skill => (
                  <span key={skill} className="flex items-center gap-1 bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-sm border border-blue-500/20">
                    {skill}
                    <button onClick={() => removeSkill(skill)} className="hover:text-blue-300 transition-colors">
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
              <input 
                type="text" 
                className="bg-transparent border-none outline-none text-sm w-full text-white placeholder-slate-500"
                placeholder="Type a skill and press Enter..."
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={handleAddSkill}
              />
            </div>
          </div>

          {/* Projects */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <label className="input-label mb-0 flex items-center gap-2">
                <Briefcase size={16} className="text-purple-400" />
                Projects
              </label>
              <button onClick={addProject} className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
                <Plus size={14} /> Add Project
              </button>
            </div>
            
            <div className="space-y-3">
              {projects.map((proj, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <input type="text" className="input-glass flex-1" placeholder="Project Name" defaultValue={proj.name} />
                  <input type="text" className="input-glass flex-1" placeholder="Tech Stack (e.g. React, Node, MongoDB)" defaultValue={proj.tech} />
                  <button 
                    onClick={() => setProjects(projects.filter((_, i) => i !== idx))}
                    className="p-3 bg-red-500/10 text-red-400 rounded-lg border border-red-500/20 hover:bg-red-500/20 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
              {projects.length === 0 && (
                <p className="text-sm text-slate-500 italic">No projects added yet.</p>
              )}
            </div>
          </div>

          {/* Internships */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <label className="input-label mb-0 flex items-center gap-2">
                <GraduationCap size={16} className="text-emerald-400" />
                Internship Applications
              </label>
              <button onClick={addInternship} className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
                <Plus size={14} /> Add Internship
              </button>
            </div>
            
            <div className="space-y-3">
              {internships.map((intern, idx) => (
                <div key={idx} className="flex gap-4 items-center">
                  <input type="text" className="input-glass flex-1" placeholder="Company Name" defaultValue={intern.company} />
                  <input type="text" className="input-glass flex-1" placeholder="Role" defaultValue={intern.role} />
                  <select className="input-glass w-48 appearance-none" defaultValue={intern.status}>
                    <option value="Applied">Applied</option>
                    <option value="In Progress">Interviewing</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                  <button 
                    onClick={() => setInternships(internships.filter((_, i) => i !== idx))}
                    className="p-3 bg-red-500/10 text-red-400 rounded-lg border border-red-500/20 hover:bg-red-500/20 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
              {internships.length === 0 && (
                <p className="text-sm text-slate-500 italic">No internships added yet.</p>
              )}
            </div>
          </div>

          {/* Analyze Action */}
          <div className="pt-6 border-t border-slate-800 flex justify-end">
            <button 
              onClick={handleAnalyze} 
              disabled={isAnalyzing}
              className="btn-glow text-lg px-8 py-3 w-full md:w-auto"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Analyzing Profile...
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  Generate AI Analysis
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Results Section */}
      {showResults && <AiResults onNavigate={onNavigate} />}
      
    </div>
  );
};
