
import React, { useState, useEffect } from 'react';
import { MatchState, TeamData } from '../types';
import { LEAGUES, TEAM_LIST } from '../constants';
import { Settings2, Hash, ChevronDown, ChevronUp, Edit3, Upload, Clock } from 'lucide-react';

interface ControlPanelProps {
  match: MatchState;
  homeTeam: TeamData;
  awayTeam: TeamData;
  onChange: (newMatch: MatchState) => void;
  onHomeTeamUpdate: (team: TeamData) => void;
  onAwayTeamUpdate: (team: TeamData) => void;
}

const TeamEditor = ({ 
  label, 
  team, 
  onUpdate 
}: { 
  label: string; 
  team: TeamData; 
  onUpdate: (t: TeamData) => void 
}) => {
  const [search, setSearch] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const filterTeams = (s: string) => {
    if (!s) return [];
    return TEAM_LIST.filter(t => t.name.toLowerCase().includes(s.toLowerCase()) || t.shortCode.toLowerCase().includes(s.toLowerCase())).slice(0, 8);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate({ ...team, logoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-3 p-3 bg-slate-900/50 rounded-lg border border-slate-700">
      <div className="flex justify-between items-center">
         <label className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</label>
         <button 
           onClick={() => setIsExpanded(!isExpanded)} 
           className="text-indigo-400 hover:text-indigo-300 text-xs flex items-center gap-1"
         >
           {isExpanded ? <ChevronUp size={12}/> : <Edit3 size={12}/>}
           {isExpanded ? 'Collapse' : 'Edit Details'}
         </button>
      </div>

      {/* Quick Select / Search */}
      <div className="relative">
         <input 
            type="text"
            placeholder={`Search ${label}...`}
            className="w-full bg-slate-800 border border-slate-600 rounded-md px-3 py-2 text-white text-sm focus:border-indigo-500 outline-none placeholder:text-slate-600"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
         />
         {search && (
           <div className="absolute z-20 w-full bg-slate-800 border border-slate-600 rounded-md shadow-xl mt-1 max-h-48 overflow-y-auto">
              {filterTeams(search).map(t => (
                <div 
                  key={t.id} 
                  className="px-3 py-2 hover:bg-slate-700 cursor-pointer text-sm text-white flex items-center gap-2"
                  onClick={() => {
                    onUpdate(t);
                    setSearch('');
                  }}
                >
                  <img src={t.logoUrl} className="w-4 h-4 object-contain" alt="" />
                  <span>{t.name}</span>
                </div>
              ))}
              {filterTeams(search).length === 0 && (
                <div className="px-3 py-2 text-xs text-slate-500 italic">No presets found. Use custom fields below.</div>
              )}
           </div>
         )}
      </div>

      {/* Custom Fields - Always Visible if needed, or toggled */}
      <div className={`space-y-3 transition-all duration-300 overflow-hidden ${isExpanded ? 'max-h-[500px] opacity-100 pt-2' : 'max-h-0 opacity-0'}`}>
          <div className="grid grid-cols-2 gap-2">
             <div className="space-y-1">
               <label className="text-[10px] uppercase text-slate-500">Short Code (3)</label>
               <input 
                  type="text" 
                  maxLength={3}
                  value={team.shortCode}
                  onChange={(e) => onUpdate({...team, shortCode: e.target.value.toUpperCase()})}
                  className="w-full bg-slate-800 border border-slate-600 rounded px-2 py-1 text-sm font-mono text-center"
               />
             </div>
             <div className="space-y-1">
               <label className="text-[10px] uppercase text-slate-500">Color</label>
               <div className="flex gap-2">
                 <input 
                    type="color" 
                    value={team.primaryColor}
                    onChange={(e) => onUpdate({...team, primaryColor: e.target.value})}
                    className="h-8 w-8 rounded cursor-pointer bg-transparent border-none"
                 />
                 <input 
                    type="text" 
                    value={team.primaryColor}
                    onChange={(e) => onUpdate({...team, primaryColor: e.target.value})}
                    className="w-full bg-slate-800 border border-slate-600 rounded px-2 py-1 text-xs font-mono"
                 />
               </div>
             </div>
          </div>
          
          <div className="space-y-1">
             <label className="text-[10px] uppercase text-slate-500">Logo URL or Upload</label>
             <div className="flex gap-2 items-center">
                 <input 
                    type="text" 
                    value={team.logoUrl || ''}
                    onChange={(e) => onUpdate({...team, logoUrl: e.target.value})}
                    placeholder="https://..."
                    className="w-full bg-slate-800 border border-slate-600 rounded px-2 py-1 text-xs text-slate-300"
                 />
                 <label className="cursor-pointer bg-slate-700 hover:bg-slate-600 text-white p-1.5 rounded border border-slate-500" title="Upload Image">
                    <Upload size={14} />
                    <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                 </label>
             </div>
             <p className="text-[9px] text-slate-500">Upload a PNG/JPG if the URL fails to load in download.</p>
          </div>
      </div>
      
      {/* Active Team Summary */}
      {!isExpanded && (
        <div className="flex items-center gap-3 p-2 bg-slate-800/50 rounded">
           {team.logoUrl ? (
             <img src={team.logoUrl} alt="Logo" className="w-8 h-8 object-contain" />
           ) : (
             <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold">{team.shortCode[0]}</div>
           )}
           <div>
             <div className="font-bold text-sm text-white leading-tight">{team.name}</div>
             <div className="text-xs text-indigo-400 font-mono">{team.shortCode}</div>
           </div>
        </div>
      )}
    </div>
  );
};

export const ControlPanel: React.FC<ControlPanelProps> = ({ 
  match, 
  homeTeam, 
  awayTeam, 
  onChange, 
  onHomeTeamUpdate, 
  onAwayTeamUpdate 
}) => {
  
  const handleChange = (field: keyof MatchState, value: any) => {
    onChange({ ...match, [field]: value });
  };

  return (
    <div className="bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-700 h-fit">
      <div className="flex items-center gap-2 mb-6 text-indigo-400">
        <Settings2 size={24} />
        <h2 className="text-xl font-bold text-white">Match Config</h2>
      </div>

      <div className="space-y-6">
        {/* League Selection */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">Competition</label>
          <select
            value={match.leagueId}
            onChange={(e) => handleChange('leagueId', e.target.value)}
            className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
          >
            {Object.values(LEAGUES).map((league) => (
              <option key={league.id} value={league.id}>
                {league.name}
              </option>
            ))}
          </select>
        </div>
        
        {/* Match Status */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1">
             <Clock size={12} /> Match Period
          </label>
          <select
            value={match.matchStatus}
            onChange={(e) => handleChange('matchStatus', e.target.value)}
            className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="">(None)</option>
            <option value="1ST HALF">1st Half</option>
            <option value="2ND HALF">2nd Half</option>
            <option value="HALF TIME">Half Time</option>
            <option value="FULL TIME">Full Time</option>
            <option value="EXTRA TIME">Extra Time</option>
            <option value="PENALTIES">Penalties</option>
          </select>
        </div>

        {/* Scores */}
        <div className="grid grid-cols-2 gap-4">
           <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                 <Hash size={12} /> Home Score
              </label>
              <input
                type="number"
                min="0"
                value={match.homeScore}
                onChange={(e) => handleChange('homeScore', parseInt(e.target.value) || 0)}
                className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white font-mono text-lg focus:border-indigo-500 outline-none text-center"
              />
           </div>
           <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                 <Hash size={12} /> Away Score
              </label>
              <input
                type="number"
                min="0"
                value={match.awayScore}
                onChange={(e) => handleChange('awayScore', parseInt(e.target.value) || 0)}
                className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white font-mono text-lg focus:border-indigo-500 outline-none text-center"
              />
           </div>
        </div>

        <div className="w-full border-t border-slate-700 my-2"></div>

        {/* Team Editors */}
        <TeamEditor label="Home Team" team={homeTeam} onUpdate={onHomeTeamUpdate} />
        <TeamEditor label="Away Team" team={awayTeam} onUpdate={onAwayTeamUpdate} />

        <div className="pt-4 border-t border-slate-700">
          <p className="text-xs text-slate-500 text-center">
             Select a preset team or click "Edit Details" to customize name, code, color, and logo manually.
          </p>
        </div>

      </div>
    </div>
  );
};
