export interface Team {
  id: string;
  name: string;
  logo?: string | null;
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
  capacity?: string | null;
  image?: string | null;
  description?: string | null;
}

export interface Player {
  id: string;
  name: string;
  role: 'Batsman' | 'Bowler' | 'All-rounder' | 'Wicket-keeper';
  employeeId?: string | null;
}

export interface Match {
  id: string;
  matchNumber: number;
  team1: Team;
  team2: Team;
  date: Date;
  venue: string;
  status: 'scheduled' | 'live' | 'completed';
  youtubeUrl?: string | null;
  cricheroesUrl?: string | null;
  result?: MatchResult;
  team1SourceMatchId?: string | null;
  team2SourceMatchId?: string | null;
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
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
  addTeam: (team: Team) => Promise<void>;
  updateTeam: (id: string, team: Partial<Team>) => Promise<void>;
  deleteTeam: (id: string) => Promise<void>;
  addMatch: (match: Match) => Promise<void>;
  updateMatch: (id: string, match: Partial<Match>) => Promise<void>;
  deleteMatch: (id: string) => Promise<void>;
  addGroup: (group: Group) => void;
  addStadium: (stadium: Stadium) => Promise<void>;
  updateStadium: (id: string, stadium: Partial<Stadium>) => Promise<void>;
  deleteStadium: (id: string) => Promise<void>;
  hydrateGroups: () => void;
}
