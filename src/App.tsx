import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { Dashboard } from './pages/Dashboard';
import { AnalyzeSkills } from './pages/AnalyzeSkills';
import { CareerMemory } from './pages/CareerMemory';
import { ResumeAnalyzer } from './pages/ResumeAnalyzer';
import { CareerRoadmap } from './pages/CareerRoadmap';

function App() {
  const [currentPath, setCurrentPath] = useState('dashboard');
  const userName = 'Alex';

  const renderPage = () => {
    switch (currentPath) {
      case 'dashboard':
        return <Dashboard />;
      case 'analyze':
        return <AnalyzeSkills onNavigate={setCurrentPath} />;
      case 'memory':
        return <CareerMemory />;
      case 'resume':
        return <ResumeAnalyzer />;
      case 'roadmap':
        return <CareerRoadmap />;
      case 'settings':
        return <div className="p-6"><h2 className="text-2xl font-bold mb-4">Settings</h2><p className="text-slate-400">Manage your account preferences.</p></div>;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar currentPath={currentPath} onNavigate={setCurrentPath} />
      <div className="main-wrapper">
        <Topbar userName={userName} />
        <main className="page-content">
          <div className="page-container animate-fade-in">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
