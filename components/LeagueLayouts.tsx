import React from 'react';
import { MatchState, TeamData, LeagueTheme } from '../types';
import { Trophy } from 'lucide-react';

interface LayoutProps {
  match: MatchState;
  homeTeam: TeamData;
  awayTeam: TeamData;
  theme: LeagueTheme;
}

// Helper for Team Logo - Uses reliable CORS proxy (wsrv.nl) to ensure html2canvas can read the image
const TeamLogo = ({ team, size = 'md', className = '' }: { team: TeamData; size?: 'sm' | 'md' | 'lg' | 'xl'; className?: string }) => {
  const sizeClass = {
    sm: 'w-6 h-6',
    md: 'w-14 h-14', // Increased from 10
    lg: 'w-20 h-20', // Increased from 16
    xl: 'w-28 h-28'  // Increased from 24
  }[size];

  // Helper to proxy URLs to avoid CORS issues during canvas generation
  const getProxyUrl = (url?: string) => {
    if (!url) return undefined;
    if (url.startsWith('data:')) return url; // Base64 is always safe
    
    // Using wsrv.nl (images.weserv.nl) as a proxy.
    // It enables CORS and handles SSL correctly, which is crucial for html2canvas.
    // We strip the protocol from the source URL for wsrv usage if needed, but it handles full URLs too.
    return `https://wsrv.nl/?url=${encodeURIComponent(url)}&output=png`; 
  };

  if (team.logoUrl) {
    return (
      <img 
        src={getProxyUrl(team.logoUrl)} 
        alt={team.name} 
        crossOrigin="anonymous" 
        className={`object-contain ${sizeClass} ${className} filter drop-shadow-sm`}
        onError={(e) => {
          // Fallback if proxy fails, try direct (might fail download but shows in preview)
          const img = e.target as HTMLImageElement;
          // Prevent infinite loop
          if (img.src.includes('wsrv.nl')) {
             img.src = team.logoUrl!; 
          }
        }}
      />
    );
  }

  // Fallback if no logo
  return (
    <div 
      className={`rounded-full flex items-center justify-center font-bold border-2 border-white/20 bg-white/10 ${sizeClass} ${className}`}
      style={{ backgroundColor: team.primaryColor, color: team.primaryColor === '#ffffff' ? '#000' : '#fff' }}
    >
      {team.shortCode.substring(0, 1)}
    </div>
  );
};

// --- UEFA Champions League Style (Floating Box) ---
export const UEFALayout: React.FC<LayoutProps> = ({ match, homeTeam, awayTeam, theme }) => {
  return (
    <div className={`relative w-full h-full flex flex-col items-center justify-center overflow-hidden ${theme.fontFamily}`}>
        {/* Background - Starball Pattern Simulation */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#001d5a] via-[#0b0f2a] to-[#000000]" />
        <div className="absolute inset-0 opacity-20" 
             style={{ 
               backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', 
               backgroundSize: '30px 30px' 
             }} 
        />
        
        {/* Scoreboard Container */}
        <div id="scoreboard-capture-area" className="relative z-10 flex flex-col items-center animate-fade-in-up p-4 rounded-xl">
            {/* SOLID GRADIENT & CURVED CORNERS */}
            <div className="flex items-stretch shadow-2xl rounded-2xl overflow-hidden border border-white/20 bg-gradient-to-b from-[#142440] to-[#0a1220]">
                
                {/* Home Team */}
                <div className="flex items-center px-4 py-3 gap-3 min-w-[160px] justify-end border-r border-white/10">
                    <span className="text-xl font-bold tracking-wider text-white uppercase">{homeTeam.shortCode}</span>
                    <TeamLogo team={homeTeam} size="lg" />
                </div>

                {/* Score Center */}
                <div className="flex flex-col items-center justify-center min-w-[100px] bg-black px-3">
                     <div className="flex items-center justify-center gap-1 mb-1">
                        <Trophy className="w-3 h-3 text-white/50" />
                        <span className="text-[10px] tracking-[0.2em] text-white/70 uppercase">Group Stage</span>
                     </div>
                     <div className="flex items-center gap-2 text-4xl font-bold text-white tabular-nums">
                        <span>{match.homeScore}</span>
                        <span className="text-white/40 text-2xl">-</span>
                        <span>{match.awayScore}</span>
                     </div>
                </div>

                {/* Away Team */}
                <div className="flex items-center px-4 py-3 gap-3 min-w-[160px] justify-start border-l border-white/10">
                    <TeamLogo team={awayTeam} size="lg" />
                    <span className="text-xl font-bold tracking-wider text-white uppercase">{awayTeam.shortCode}</span>
                </div>
            </div>
            
            {/* Lower Third / Sponsor Space */}
            <div className="mt-2 text-white/40 text-xs tracking-widest uppercase font-semibold">
                Official Broadcast Graphic
            </div>
        </div>
    </div>
  );
};

// --- Premier League Style (Header Bar) ---
export const PremierLeagueLayout: React.FC<LayoutProps> = ({ match, homeTeam, awayTeam, theme }) => {
  return (
    <div className={`relative w-full h-full flex flex-col pt-16 ${theme.fontFamily}`}>
        {/* Background - Broadcast blurred feel */}
        <div className="absolute inset-0 bg-gray-900">
           <div className="absolute inset-0 bg-gradient-to-r" style={{
             backgroundImage: `linear-gradient(to right, ${theme.colors.primary}, ${theme.colors.accent})`,
             opacity: 0.8,
             mixBlendMode: 'multiply'
           }} />
           <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        </div>

        {/* The Header Bar - Rounded Corners Added */}
        <div id="scoreboard-capture-area" className="relative z-10 w-auto min-w-[650px] inline-flex items-center h-24 bg-white shadow-2xl mx-auto rounded-2xl overflow-visible ring-1 ring-black/10">
            
            {/* Home Side */}
            <div className="flex-1 flex items-center justify-end pr-14 pl-6 gap-4 bg-gradient-to-r from-gray-100 to-white h-full relative overflow-hidden rounded-l-2xl">
                <span className="text-5xl font-bold uppercase tracking-tighter transform -skew-x-6" style={{color: theme.colors.primary}}>{homeTeam.shortCode}</span>
                <div className="w-3 h-full absolute right-0 top-0 bottom-0" style={{backgroundColor: homeTeam.primaryColor}}></div>
            </div>

            {/* Score Center - Solid Colors */}
            <div className="flex items-center justify-center text-white h-[115%] px-8 transform -skew-x-12 z-20 shadow-xl border-b-4 relative" style={{backgroundColor: theme.colors.primary, borderColor: theme.colors.accent}}>
                <div className="transform skew-x-12 flex flex-col items-center justify-center">
                    <div className="flex items-center gap-4 text-6xl font-bold leading-none pt-2">
                        <span>{match.homeScore}</span>
                        <span className="text-4xl pb-2" style={{color: theme.colors.accent}}>:</span>
                        <span>{match.awayScore}</span>
                    </div>
                </div>
            </div>

            {/* Away Side */}
            <div className="flex-1 flex items-center justify-start pl-14 pr-6 gap-4 bg-gradient-to-l from-gray-100 to-white h-full relative overflow-hidden rounded-r-2xl">
                <div className="w-3 h-full absolute left-0 top-0 bottom-0" style={{backgroundColor: awayTeam.primaryColor}}></div>
                <span className="text-5xl font-bold uppercase tracking-tighter transform -skew-x-6" style={{color: theme.colors.primary}}>{awayTeam.shortCode}</span>
            </div>
            
            {/* Logos Floating - Larger and closer */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 drop-shadow-2xl z-30">
                 <TeamLogo team={homeTeam} size="xl" className="scale-110" />
            </div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 drop-shadow-2xl z-30">
                 <TeamLogo team={awayTeam} size="xl" className="scale-110" />
            </div>

        </div>
    </div>
  );
};

// --- La Liga / Minimal Style (Tech/Modern) ---
export const LaLigaLayout: React.FC<LayoutProps> = ({ match, homeTeam, awayTeam, theme }) => {
  return (
    <div className={`relative w-full h-full flex flex-col justify-end pb-16 items-center ${theme.fontFamily}`}>
         {/* Background */}
         <div className="absolute inset-0 bg-slate-800">
             {/* Tech lines */}
             <div className="absolute top-0 left-0 w-full h-full opacity-30" 
                  style={{backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 10px 10px'}}></div>
             <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent opacity-80" />
         </div>

         {/* Scoreboard Wrapper for Capture */}
         <div id="scoreboard-capture-area" className="flex flex-col items-center">
             {/* Scoreboard Bar - Solid and Rounded */}
             <div className="relative z-10 flex items-center h-24 bg-[#111] text-white rounded-2xl overflow-hidden border-b-4 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] min-w-[500px] ring-1 ring-white/10" style={{borderColor: theme.colors.primary}}>
                
                {/* Logo Home */}
                <div className="w-24 h-full flex items-center justify-center bg-zinc-900 relative">
                    <div className="absolute inset-y-0 left-0 w-2" style={{backgroundColor: homeTeam.primaryColor}}></div>
                    <TeamLogo team={homeTeam} size="lg" />
                </div>
                
                {/* Home Name */}
                <div className="flex-1 px-4 text-right bg-gradient-to-r from-zinc-900 to-zinc-800 h-full flex items-center justify-end">
                    <span className="text-4xl font-semibold uppercase tracking-wide">{homeTeam.shortCode}</span>
                </div>

                {/* Score Box - Solid Color */}
                <div className="h-full px-6 flex items-center justify-center text-black clip-path-slant mx-0 relative z-20" style={{backgroundColor: theme.colors.primary}}>
                     <span className="text-5xl font-extrabold">{match.homeScore}</span>
                     <span className="mx-2 text-2xl opacity-50">-</span>
                     <span className="text-5xl font-extrabold">{match.awayScore}</span>
                </div>

                {/* Away Name */}
                <div className="flex-1 px-4 text-left bg-gradient-to-l from-zinc-900 to-zinc-800 h-full flex items-center justify-start">
                    <span className="text-4xl font-semibold uppercase tracking-wide">{awayTeam.shortCode}</span>
                </div>

                 {/* Logo Away */}
                 <div className="w-24 h-full flex items-center justify-center bg-zinc-900 relative">
                    <div className="absolute inset-y-0 right-0 w-2" style={{backgroundColor: awayTeam.primaryColor}}></div>
                    <TeamLogo team={awayTeam} size="lg" />
                </div>
             </div>
         </div>
    </div>
  );
};
