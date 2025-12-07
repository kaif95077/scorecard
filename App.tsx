
import React, { useState } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { ScoreboardPreview } from './components/ScoreboardPreview';
import { MatchState, TeamData } from './types';
import { TEAMS } from './constants';
import { MonitorPlay } from 'lucide-react';

const App: React.FC = () => {
  // Initial Match State
  const [matchState, setMatchState] = useState<MatchState>({
    leagueId: 'uefa_cl',
    homeTeam: 'real-madrid', // These IDs are less relevant now that we have full objects below
    awayTeam: 'man-city',
    homeScore: 0,
    awayScore: 0,
    time: '00',
    isFullTime: false,
    matchStatus: '1ST HALF',
  });

  // Fully Editable Team States
  // Initializing with data from TEAMS but allowing overrides
  const [homeTeam, setHomeTeam] = useState<TeamData>(TEAMS['real-madrid']);
  const [awayTeam, setAwayTeam] = useState<TeamData>(TEAMS['man-city']);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      
      {/* Navbar */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-lg shadow-lg shadow-indigo-500/20">
               <MonitorPlay className="text-white w-6 h-6" />
             </div>
             <div>
               <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                 ScoreFlash
               </h1>
               <p className="text-xs text-slate-500 tracking-wide font-medium">BROADCAST GRAPHICS ENGINE</p>
             </div>
          </div>
          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-slate-400">
             <span className="hover:text-white cursor-pointer transition-colors">Documentation</span>
             <span className="hover:text-white cursor-pointer transition-colors">Templates</span>
             <a href="#" className="px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 text-white transition-all border border-slate-700">
               v1.1.0
             </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Controls (4 cols) */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <ControlPanel 
              match={matchState} 
              homeTeam={homeTeam}
              awayTeam={awayTeam}
              onChange={setMatchState}
              onHomeTeamUpdate={setHomeTeam}
              onAwayTeamUpdate={setAwayTeam}
            />
          </div>

          {/* Right Column: Preview (8 cols) */}
          <div className="lg:col-span-8 order-1 lg:order-2 flex flex-col gap-8">
             <ScoreboardPreview 
               match={matchState} 
               homeTeam={homeTeam}
               awayTeam={awayTeam}
             />
             
             {/* Info Block */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-800 hover:border-indigo-500/30 transition-colors">
                   <h3 className="font-semibold text-white mb-1">Real-time Rendering</h3>
                   <p className="text-xs text-slate-400">Changes reflect instantly on the canvas without refresh.</p>
                </div>
                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-800 hover:border-indigo-500/30 transition-colors">
                   <h3 className="font-semibold text-white mb-1">Broadcast Quality</h3>
                   <p className="text-xs text-slate-400">Optimized CSS layouts mimicking top-tier TV productions.</p>
                </div>
                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-800 hover:border-indigo-500/30 transition-colors">
                   <h3 className="font-semibold text-white mb-1">Custom Teams</h3>
                   <p className="text-xs text-slate-400">Manually edit team codes, colors, and logos for any club.</p>
                </div>
             </div>
          </div>

        </div>
      </main>
      
      <footer className="border-t border-slate-800 mt-12 py-8 text-center text-slate-600 text-sm">
        <p>© 2024 ScoreFlash Generator. Built for MVP Demo.</p>
      </footer>

    </div>
  );
};

export default App;
