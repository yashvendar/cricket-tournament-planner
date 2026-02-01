export interface Team {
  id: string;
  name: string;
  logo?: string;
  group: string;
  players: Player[];
  matchesPlayed: number;
  wins: number;
  losses: number;
  points: number;
}

export interface Stadium {
  id: string;
  name: string;
  location: string;
  capacity?: string;
  image?: string;
  description?: string;
}

export interface Player {
  id: string;
  name: string;
  role: 'Batsman' | 'Bowler' | 'All-rounder' | 'Wicket-keeper';
}

export interface Match {
  id: string;
  matchNumber: number;
  team1: Team;
  team2: Team;
  date: Date;
  venue: string;
  status: 'scheduled' | 'live' | 'completed';
  youtubeUrl?: string;
  cricheroesUrl?: string;
  result?: MatchResult;
}

export interface MatchResult {
  winner: Team;
  margin: string;
  team1Score: string;
  team2Score: string;
}

export interface Group {
  name: string;
  teams: Team[];
}

export interface TournamentStore {
  teams: Team[];
  matches: Match[];
  groups: Group[];
  stadiums: Stadium[];
  addTeam: (team: Team) => void;
  updateTeam: (id: string, team: Partial<Team>) => void;
  deleteTeam: (id: string) => void;
  addMatch: (match: Match) => void;
  updateMatch: (id: string, match: Partial<Match>) => void;
  deleteMatch: (id: string) => void;
  addGroup: (group: Group) => void;
  addStadium: (stadium: Stadium) => void;
  updateStadium: (id: string, stadium: Partial<Stadium>) => void;
  deleteStadium: (id: string) => void;
}
