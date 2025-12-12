
import React, { useRef } from 'react';
import { MatchState, LeagueTheme, TeamData } from '../types';
import { UEFALayout, PremierLeagueLayout, LaLigaLayout, Ligue1Layout } from './LeagueLayouts';
import { LEAGUES } from '../constants';
import { Download } from 'lucide-react';

interface PreviewProps {
  match: MatchState;
  homeTeam: TeamData;
  awayTeam: TeamData;
}

declare global {
  interface Window {
    html2canvas: any;
  }
}

export const ScoreboardPreview: React.FC<PreviewProps> = ({ match, homeTeam, awayTeam }) => {
  const previewRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!previewRef.current || !window.html2canvas) return;

    try {
      // Wait for fonts to be ready to avoid text glitching
      await document.fonts.ready;

      // Attempt to find the specific capture area (the scorecard itself)
      const elementToCapture = previewRef.current.querySelector('#scoreboard-capture-area') as HTMLElement || previewRef.current;

      const canvas = await window.html2canvas(elementToCapture, {
        scale: 2, // Higher resolution
        useCORS: true,
        allowTaint: false, // Ensure we don't allow tainted canvas
        backgroundColor: null, // Transparent background
        imageTimeout: 20000, // Wait longer for external images
        logging: true,
        // Crucial settings for consistent capture across devices
        windowWidth: 1920,
        windowHeight: 1080,
        // Crucial for Vercel/Production: Modify the clone to stop animations and force layout
        onclone: (clonedDoc: Document) => {
          const element = clonedDoc.querySelector('#scoreboard-capture-area') as HTMLElement;
          if (element) {
            // Stop any fade-in animations so the image isn't invisible/transparent
            element.style.animation = 'none';
            element.style.opacity = '1';
            element.style.transition = 'none';
            
            // Force a fixed width on the clone to prevent wrapping on mobile devices
            element.style.width = 'fit-content';
            element.style.minWidth = 'auto'; // Remove explicit min-width to allow fit-content to work
            element.style.margin = '0 auto'; // Ensure centering
            element.style.whiteSpace = 'nowrap';
          }
        }
      });

      const link = document.createElement('a');
      link.download = `ScoreFlash_${match.leagueId}_${homeTeam.shortCode}_vs_${awayTeam.shortCode}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error("Failed to generate image:", error);
      alert("Error generating image. If using a custom logo, ensure the URL is publicly accessible. Try uploading the file directly instead.");
    }
  };

  const currentTheme = LEAGUES[match.leagueId] || LEAGUES['uefa_cl'];

  // Map league ID to layout component
  const renderLayout = () => {
    switch (match.leagueId) {
      case 'uefa_cl':
      case 'uefa_el':
      case 'uefa_conf':
      case 'euro':
      case 'nations_league':
      case 'world_cup':
        return <UEFALayout match={match} homeTeam={homeTeam} awayTeam={awayTeam} theme={currentTheme} />;
      
      case 'pl':
      case 'efl_champ':
      case 'efl_l1':
      case 'efl_cup':
      case 'spfl':
      case 'wsl':
        return <PremierLeagueLayout match={match} homeTeam={homeTeam} awayTeam={awayTeam} theme={currentTheme} />;
      
      case 'ligue_1':
      case 'prem_ligue_w':
        return <Ligue1Layout match={match} homeTeam={homeTeam} awayTeam={awayTeam} theme={currentTheme} />;

      case 'laliga':
      case 'laliga2':
      case 'liga_mx':
      case 'brasileirao':
      case 'liga_portugal':
        return <LaLigaLayout match={match} homeTeam={homeTeam} awayTeam={awayTeam} theme={currentTheme} />;
        
      default:
        // Default fallback for generic minimal styles
        return <LaLigaLayout match={match} homeTeam={homeTeam} awayTeam={awayTeam} theme={currentTheme} />;
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full max-w-4xl mx-auto">
      {/* Action Bar */}
      <div className="flex justify-between items-center bg-slate-800 p-4 rounded-lg shadow-sm border border-slate-700">
        <h2 className="text-lg font-semibold text-slate-200">Live Preview</h2>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-md font-medium transition-colors shadow-lg shadow-indigo-500/20"
        >
          <Download size={18} />
          <span>Download Scorecard</span>
        </button>
      </div>

      {/* The Canvas */}
      <div className="w-full aspect-video bg-black rounded-lg overflow-hidden shadow-2xl border border-slate-700 relative group">
          {/* This specific div is what gets screenshotted */}
          <div ref={previewRef} className="w-full h-full bg-slate-900 text-white relative select-none">
             {renderLayout()}
          </div>
          
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-white/30 pointer-events-none">
            Preview Mode • 1920x1080 Aspect
          </div>
      </div>
    </div>
  );
};
