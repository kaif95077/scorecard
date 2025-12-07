
export type LeagueId = string; // Relaxed to string to allow extensive list

export interface LeagueTheme {
  id: LeagueId;
  name: string;
  fontFamily: string;
  colors: {
    primary: string;
    accent: string;
    text: string;
  };
  layout: 'header' | 'floating_box' | 'minimal' | 'modern_sidebar';
}

export interface TeamData {
  id: string;
  name: string;
  shortCode: string;
  primaryColor: string;
  logoUrl?: string;
}

export interface MatchState {
  leagueId: LeagueId;
  homeTeam: string; // ID or Name
  awayTeam: string; // ID or Name
  homeScore: number;
  awayScore: number;
  time: string;
  isFullTime: boolean;
  matchStatus: string; // Added back for 1st/2nd Half text
}
