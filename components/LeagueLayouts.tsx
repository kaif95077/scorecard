
import React, { useState, useEffect } from 'react';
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
  const [imgSrc, setImgSrc] = useState<string | undefined>(undefined);
  const [useProxy, setUseProxy] = useState(true);

  // Update source when team changes
  useEffect(() => {
    if (team.logoUrl) {
      if (team.logoUrl.startsWith('data:')) {
        setImgSrc(team.logoUrl);
        setUseProxy(false);
      } else {
        // Default to proxy for CORS support. Add timestamp to avoid caching failures.
        setImgSrc(`https://wsrv.nl/?url=${encodeURIComponent(team.logoUrl)}&output=png`);
        setUseProxy(true);
      }
    } else {
      setImgSrc(undefined);
    }
  }, [team.logoUrl]);

  const handleError = () => {
    // If proxy fails, fallback to original URL
    if (useProxy && team.logoUrl) {
      console.warn(`Proxy failed for ${team.name}, falling back to original URL.`);
      setImgSrc(team.logoUrl);
      setUseProxy(false);
    } else {
      // If original also fails (or we weren't using proxy), clear it to show text fallback
      setImgSrc(undefined);
    }
  };

  const sizeClass = {
    sm: 'w-6 h-6',
    md: 'w-12 h-12',
    lg: 'w-20 h-20',
    xl: 'w-28 h-28',
  }[size];

  if (imgSrc) {
    return (
      <img 
        src={imgSrc} 
        alt={team.name} 
        // Only use crossOrigin if we are using the proxy (which supports it). 
        // If we fallback to original, removing it might allow display (though download might be tainted).
        crossOrigin={useProxy ? "anonymous" : undefined}
        className={`object-contain ${sizeClass} ${className} bg-transparent`}
        onError={handleError}
      />
    );
  }

  // Fallback if no logo
  return (
    <div 
      className={`rounded-full flex items-center justify-center font-black border-2 border-white/20 bg-white/10 ${sizeClass} ${className}`}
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
        
        {/* Scoreboard Container - Includes Status Text for Capture */}
        <div id="scoreboard-capture-area" className="relative z-10 flex flex-col items-center animate-fade-in-up p-10 rounded-3xl min-w-[700px]">
            
            {/* Match Status Text - Centered Above - NOW #DAE700 */}
            {match.matchStatus && (
               <div className="mb-2 text-black font-black uppercase tracking-widest text-lg drop-shadow-sm bg-[#DAE700] px-4 py-1 rounded-full border border-white/10 shadow-[0_0_15px_rgba(218,231,0,0.4)] text-center">
                 {match.matchStatus}
               </div>
            )}

            {/* SOLID GRADIENT & CURVED CORNERS */}
            <div className="flex items-stretch shadow-2xl rounded-2xl overflow-hidden border border-white/20 bg-gradient-to-b from-[#142440] to-[#0a1220] ring-1 ring-black/20 w-full max-w-[900px]">
                
                {/* Home Team - Added flex-1 and basis-0 to force perfect symmetry */}
                <div className="flex-1 basis-0 flex items-center px-4 py-4 gap-2 min-w-[160px] justify-end border-r border-white/10">
                    <span className="text-3xl font-bold tracking-widest text-white uppercase drop-shadow-lg">{homeTeam.shortCode}</span>
                    <TeamLogo team={homeTeam} size="lg" />
                </div>

                {/* Score Center - NOW #DAE700 - REMOVED INSET SHADOW */}
                <div className="flex flex-col items-center justify-center min-w-[120px] bg-[#DAE700] px-4 py-3 shrink-0">
                     <div className="flex items-center gap-3 text-5xl font-black text-black tabular-nums leading-none">
                        <span>{match.homeScore}</span>
                        <span className="text-black/40 text-3xl">-</span>
                        <span>{match.awayScore}</span>
                     </div>
                </div>

                {/* Away Team - Added flex-1 and basis-0 to force perfect symmetry */}
                <div className="flex-1 basis-0 flex items-center px-4 py-4 gap-2 min-w-[160px] justify-start border-l border-white/10">
                    <TeamLogo team={awayTeam} size="lg" />
                    <span className="text-3xl font-bold tracking-widest text-white uppercase drop-shadow-lg">{awayTeam.shortCode}</span>
                </div>
            </div>
            
            {/* Lower Third / Sponsor Space */}
            <div className="mt-3 text-white/40 text-xs tracking-[0.2em] uppercase font-bold text-center">
                Official Broadcast Graphic
            </div>
        </div>
    </div>
  );
};

// --- Premier League Style (Header Bar) ---
export const PremierLeagueLayout: React.FC<LayoutProps> = ({ match, homeTeam, awayTeam, theme }) => {
  return (
    <div className={`relative w-full h-full flex flex-col pt-16 items-center ${theme.fontFamily}`}>
        {/* Background - Broadcast blurred feel */}
        <div className="absolute inset-0 bg-gray-900">
           <div className="absolute inset-0 bg-gradient-to-r" style={{
             backgroundImage: `linear-gradient(to right, ${theme.colors.primary}, ${theme.colors.accent})`,
             opacity: 0.8,
             mixBlendMode: 'multiply'
           }} />
           <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        </div>

        {/* Capture Container - Added Padding and Min Width for safety */}
        <div id="scoreboard-capture-area" className="flex flex-col items-center relative z-10 w-full overflow-visible p-10 min-w-[800px]">
            
            {/* Match Status - Above Bar */}
            {match.matchStatus && (
               <div className="mb-2 text-white font-black uppercase tracking-wider text-xl drop-shadow-lg bg-black/40 px-4 py-1 rounded-full backdrop-blur-md">
                 {match.matchStatus}
               </div>
            )}

            {/* The Header Bar - Rounded Corners Added */}
            <div className="w-auto min-w-[650px] inline-flex items-center h-24 bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] mx-auto rounded-2xl overflow-visible ring-1 ring-black/10 relative">
                
                {/* Home Side */}
                <div className="flex-1 flex items-center justify-end pr-14 pl-6 gap-2 bg-gradient-to-r from-gray-50 to-white h-full relative overflow-hidden rounded-l-2xl border-r-2 border-white/50">
                    <span className="text-5xl font-black uppercase tracking-tighter transform -skew-x-6 drop-shadow-sm" style={{color: theme.colors.primary}}>{homeTeam.shortCode}</span>
                    <div className="w-4 h-full absolute right-0 top-0 bottom-0" style={{backgroundColor: homeTeam.primaryColor}}></div>
                </div>

                {/* Score Center - Solid Colors - REMOVED SHADOW-XL */}
                <div className="flex items-center justify-center text-white h-[115%] px-10 transform -skew-x-12 z-20 border-b-4 relative" style={{backgroundColor: theme.colors.primary, borderColor: theme.colors.accent}}>
                    <div className="transform skew-x-12 flex flex-col items-center justify-center">
                        <div className="flex items-center gap-3 text-6xl font-black leading-none pb-1 drop-shadow-md">
                            <span>{match.homeScore}</span>
                            <span className="text-4xl pb-1 opacity-80" style={{color: theme.colors.accent}}>:</span>
                            <span>{match.awayScore}</span>
                        </div>
                    </div>
                </div>

                {/* Away Side */}
                <div className="flex-1 flex items-center justify-start pl-14 pr-6 gap-2 bg-gradient-to-l from-gray-50 to-white h-full relative overflow-hidden rounded-r-2xl border-l-2 border-white/50">
                    <div className="w-4 h-full absolute left-0 top-0 bottom-0" style={{backgroundColor: awayTeam.primaryColor}}></div>
                    <span className="text-5xl font-black uppercase tracking-tighter transform -skew-x-6 drop-shadow-sm" style={{color: theme.colors.primary}}>{awayTeam.shortCode}</span>
                </div>
                
                {/* Logos Floating - Balanced */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 drop-shadow-xl z-30 transition-transform hover:scale-105">
                     <TeamLogo team={homeTeam} size="xl" className="scale-105" />
                </div>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 drop-shadow-xl z-30 transition-transform hover:scale-105">
                     <TeamLogo team={awayTeam} size="xl" className="scale-105" />
                </div>

            </div>
        </div>
    </div>
  );
};

// --- Ligue 1 Style (New Custom Layout) ---
export const Ligue1Layout: React.FC<LayoutProps> = ({ match, homeTeam, awayTeam, theme }) => {
  return (
    <div className={`relative w-full h-full flex flex-col justify-end pb-20 items-center ${theme.fontFamily}`}>
        {/* Background - Dark Blue with Lime accents */}
        <div className="absolute inset-0 bg-[#091c3e]">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
             <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-[#DAE700]/10 to-transparent"></div>
        </div>

        {/* Capture Area */}
        <div id="scoreboard-capture-area" className="flex flex-col items-center relative z-10 p-10 min-w-[700px]">
            
            {/* Match Status - UEFA Style (Pill) - LIME Background */}
            {match.matchStatus && (
               <div className="mb-3 font-black uppercase tracking-widest text-lg px-6 py-1 rounded-full border border-white/20 shadow-lg"
                    style={{ backgroundColor: theme.colors.primary, color: '#000000' }}>
                 {match.matchStatus}
               </div>
            )}

            {/* Scoreboard - Tight Spacing, Dark Blue, Lime Borders */}
            <div className="flex items-stretch h-24 bg-[#091c3e] rounded-2xl overflow-hidden border-2 shadow-[0_10px_40px_rgba(0,0,0,0.5)] min-w-[600px]" 
                 style={{ borderColor: theme.colors.primary }}>
                
                {/* Home Team - Tight gap */}
                <div className="flex-1 flex items-center justify-end px-6 gap-3 basis-0">
                    <span className="text-5xl font-black uppercase tracking-tighter text-white drop-shadow-md">{homeTeam.shortCode}</span>
                    <TeamLogo team={homeTeam} size="lg" />
                </div>

                {/* Score Center - Glassy/Dark with simple text */}
                <div className="px-6 flex items-center justify-center bg-white/5 backdrop-blur-sm border-x border-white/10 shrink-0">
                    <div className="flex items-center gap-3 text-6xl font-black text-white leading-none">
                        <span>{match.homeScore}</span>
                        <span className="text-3xl opacity-50 text-[#DAE700]">-</span>
                        <span>{match.awayScore}</span>
                    </div>
                </div>

                {/* Away Team - Tight gap */}
                <div className="flex-1 flex items-center justify-start px-6 gap-3 basis-0">
                    <TeamLogo team={awayTeam} size="lg" />
                    <span className="text-5xl font-black uppercase tracking-tighter text-white drop-shadow-md">{awayTeam.shortCode}</span>
                </div>

            </div>
            
             {/* Simple accent line */}
             <div className="mt-2 h-1 w-24 rounded-full" style={{ backgroundColor: theme.colors.primary }}></div>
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
         <div id="scoreboard-capture-area" className="flex flex-col items-center p-10 min-w-[700px]">
             
             {/* Match Status - Centered above */}
             {match.matchStatus && (
               <div className="mb-2 text-white font-bold uppercase tracking-widest text-lg drop-shadow-lg" style={{ color: theme.colors.text }}>
                 {match.matchStatus}
               </div>
             )}

             {/* Scoreboard Bar - Solid and Rounded */}
             <div className="relative z-10 flex items-center h-24 bg-[#111] text-white rounded-2xl overflow-hidden border-b-4 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.6)] min-w-[600px] ring-1 ring-white/10" style={{borderColor: theme.colors.primary}}>
                
                {/* Logo Home */}
                <div className="w-24 h-full flex items-center justify-center bg-zinc-900 relative border-r border-white/5 shrink-0">
                    <div className="absolute inset-y-0 left-0 w-2" style={{backgroundColor: homeTeam.primaryColor}}></div>
                    <TeamLogo team={homeTeam} size="lg" />
                </div>
                
                {/* Home Name - Reduced Padding */}
                <div className="flex-1 px-3 text-right bg-gradient-to-r from-zinc-900 to-zinc-800 h-full flex items-center justify-end basis-0">
                    <span className="text-4xl font-black uppercase tracking-wider">{homeTeam.shortCode}</span>
                </div>

                {/* Score Box - Solid Color */}
                <div className="h-full px-8 flex flex-col items-center justify-center text-black clip-path-slant mx-0 relative z-20 min-w-[140px] shrink-0" style={{backgroundColor: theme.colors.primary}}>
                     <div className="flex items-center justify-center leading-none">
                        <span className="text-5xl font-black">{match.homeScore}</span>
                        <span className="mx-2 text-3xl opacity-60 font-bold">-</span>
                        <span className="text-5xl font-black">{match.awayScore}</span>
                     </div>
                </div>

                {/* Away Name - Reduced Padding */}
                <div className="flex-1 px-3 text-left bg-gradient-to-l from-zinc-900 to-zinc-800 h-full flex items-center justify-start basis-0">
                    <span className="text-4xl font-black uppercase tracking-wider">{awayTeam.shortCode}</span>
                </div>

                 {/* Logo Away */}
                 <div className="w-24 h-full flex items-center justify-center bg-zinc-900 relative border-l border-white/5 shrink-0">
                    <div className="absolute inset-y-0 right-0 w-2" style={{backgroundColor: awayTeam.primaryColor}}></div>
                    <TeamLogo team={awayTeam} size="lg" />
                </div>
             </div>
         </div>
    </div>
  );
};
