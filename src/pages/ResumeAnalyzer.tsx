import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle, AlertTriangle, ChevronRight } from 'lucide-react';

export const ResumeAnalyzer: React.FC = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelected(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileSelected(e.target.files[0]);
    }
  };

  const handleFileSelected = (selectedFile: File) => {
    setFile(selectedFile);
    setIsAnalyzing(true);
    setShowResults(false);
    
    // Simulate ATS Analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 2500);
  };

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto h-full">
      <div>
        <h1 className="text-3xl font-bold mb-2">Resume Analyzer</h1>
        <p className="text-slate-400">Match your resume against industry-standard ATS algorithms.</p>
      </div>

      {!showResults ? (
        <div 
          className={`flex-1 min-h-[400px] glass-card flex flex-col items-center justify-center p-8 transition-all duration-300 border-2 border-dashed rounded-2xl
            ${isDragging ? 'border-blue-500 bg-blue-500/10 shadow-[inset_0_0_50px_rgba(59,130,246,0.1)]' : 'border-white/10 hover:border-white/20'}
            ${isAnalyzing ? 'pointer-events-none opacity-80' : ''}
          `}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {isAnalyzing ? (
            <div className="flex flex-col items-center gap-4 animate-fade-in">
              <div className="relative">
                <div className="w-20 h-20 rounded-full border-4 border-slate-800 border-t-blue-500 animate-spin"></div>
                <FileText className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-blue-500" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-white">Extracting Text & Keywords...</h3>
              <p className="text-slate-400">CareerMind AI is comparing your resume to top industry job descriptions.</p>
            </div>
          ) : (
            <>
              <div className="w-20 h-20 rounded-full bg-slate-800/80 flex items-center justify-center mb-6 text-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                <UploadCloud size={40} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Upload your resume</h3>
              <p className="text-slate-400 mb-8 max-w-md text-center">
                Drag and drop your PDF or DOCX file here, or click to browse. We support max file size of 5MB.
              </p>
              
              <label className="btn-glow cursor-pointer">
                <span>Browse Files</span>
                <input 
                  type="file" 
                  className="hidden" 
                  accept=".pdf,.doc,.docx" 
                  onChange={handleFileInput}
                />
              </label>
            </>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          {/* Main Results Left */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="glass-card p-6 flex items-center gap-6 bg-gradient-to-r from-slate-900/90 to-blue-900/20 border-l-4 border-l-blue-500">
              <div className="w-16 h-16 rounded-xl bg-slate-800 flex items-center justify-center shrink-0">
                <FileText size={32} className="text-blue-400" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-white mb-1">{file?.name || 'Resume.pdf'}</h2>
                <p className="text-sm text-slate-400">Parsed successfully • Software Engineer focus</p>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-xs text-slate-400 mb-1 uppercase tracking-wider font-semibold">ATS Match</span>
                <span className="text-3xl font-bold text-emerald-400">78%</span>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <AlertTriangle size={20} className="text-amber-500" />
                Critical Weak Points
              </h3>
              
              <div className="space-y-4 text-sm">
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <h4 className="font-semibold text-amber-500 mb-1">Missing Quantifiable Metrics</h4>
                  <p className="text-slate-300">Your experiences lack numbers. Instead of "Improved performance", use "Improved performance by 25% reducing load times by 2s."</p>
                </div>
                
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <h4 className="font-semibold text-amber-500 mb-1">Formatting Issues</h4>
                  <p className="text-slate-300">Found complex tables that ATS software struggles to parse reliably.</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <CheckCircle size={20} className="text-emerald-500" />
                Strengths Detected
              </h3>
              
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-emerald-500 mt-0.5 shrink-0" />
                  <p className="text-sm text-slate-300"><strong className="text-white font-medium">Strong Technology Stack</strong> - React, Node.js, and TypeScript are highly sought after right now.</p>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-emerald-500 mt-0.5 shrink-0" />
                  <p className="text-sm text-slate-300"><strong className="text-white font-medium">Education Section</strong> - Clear, well-formatted, and matches standard ATS parsing rules.</p>
                </li>
              </ul>
            </div>
          </div>

          {/* Action Sidebar Right */}
          <div className="flex flex-col gap-6">
            <div className="glass-card p-6 relative overflow-hidden">
              <div className="absolute -right-6 -top-6 w-32 h-32 bg-purple-500/20 blur-[40px] rounded-full pointer-events-none"></div>
              
              <h3 className="font-bold text-lg mb-4">Improvement Plan</h3>
              
              <div className="space-y-4">
                <button className="w-full p-4 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors border border-slate-700 text-left flex justify-between items-center group">
                  <div>
                    <h4 className="font-medium text-white text-sm mb-1">Add Action Verbs</h4>
                    <p className="text-xs text-slate-400">Replace weak verbs at start of bullets.</p>
                  </div>
                  <ChevronRight size={18} className="text-slate-500 group-hover:text-white transition-colors" />
                </button>
                
                <button className="w-full p-4 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors border border-slate-700 text-left flex justify-between items-center group">
                  <div>
                    <h4 className="font-medium text-white text-sm mb-1">Fix Keyword Density</h4>
                    <p className="text-xs text-slate-400">You are missing "Docker" and "AWS".</p>
                  </div>
                  <ChevronRight size={18} className="text-slate-500 group-hover:text-white transition-colors" />
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800">
                <button 
                  className="w-full btn-secondary py-2"
                  onClick={() => setShowResults(false)}
                >
                  Analyze Another Resume
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
