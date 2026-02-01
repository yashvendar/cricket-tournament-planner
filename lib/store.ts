import { create } from 'zustand';
import type { TournamentStore, Team, Match, Group, Stadium } from './types';
import { 
  createTeam, 
  updateTeamDetails, updateTeamRoster, // granular updates
  deleteTeam, 
  createMatch, 
  updateMatchDetails, updateMatchStatus, updateMatchResult, // granular updates
  deleteMatch,
  createStadium, updateStadium, deleteStadium 
} from '@/app/actions';

export const useTournamentStore = create<TournamentStore>((set, get) => ({
  teams: [],
  matches: [],
  groups: [
    { name: 'Group A', teams: [] },
    { name: 'Group B', teams: [] },
    { name: 'Group C', teams: [] },
    { name: 'Group D', teams: [] },
    { name: 'Group E', teams: [] },
  ],
  stadiums: [],
  isLoading: true,
  setLoading: (loading) => set({ isLoading: loading }),

  addTeam: async (team) => {
    // Optimistic update
    set((state) => {
      const newTeams = [...state.teams, team];
      return { 
        teams: newTeams,
        groups: state.groups.map(g => g.name === team.group ? { ...g, teams: [...g.teams, team] } : g)
      };
    });
    
    try {
      const savedTeam = await createTeam(team);
      // Replace optimistic team with confirmed team from DB
      set(state => {
         const newTeams = state.teams.map(t => t.id === team.id ? (savedTeam as Team) : t);
         return { 
           teams: newTeams,
           groups: state.groups.map(g => ({
             ...g, 
             teams: g.teams.map(t => t.id === team.id ? (savedTeam as Team) : t)
           }))
         };
      });
    } catch (e) {
      console.error("Failed to add team", e);
      // Rollback
      set(state => ({ 
        teams: state.teams.filter(t => t.id !== team.id),
        groups: state.groups.map(g => ({ ...g, teams: g.teams.filter(t => t.id !== team.id) }))
      }));
    }
  },

  updateTeam: async (id, updatedTeam) => {
    const previousTeams = get().teams;
    const previousGroups = get().groups;

    // Optimistic Update
    set(state => ({
      teams: state.teams.map(t => t.id === id ? { ...t, ...updatedTeam } : t),
      groups: state.groups.map(g => ({
        ...g,
        teams: g.teams.map(t => t.id === id ? { ...t, ...updatedTeam } : t)
      }))
    }));

    try {
        // Route to appropriate server action
        // If 'players' key exists, it's a roster update.
        if ('players' in updatedTeam) {
            await updateTeamRoster(id, updatedTeam.players as any[]);
        } 
        
        // Check if there are other keys (details) to update
        const { players, ...details } = updatedTeam;
        if (Object.keys(details).length > 0) {
            await updateTeamDetails(id, details);
        }
    } catch (e) {
        console.error("Failed to update team", e);
        // Rollback
        set({ teams: previousTeams, groups: previousGroups });
    }
  },

  deleteTeam: async (id) => {
    set(state => ({ 
      teams: state.teams.filter(t => t.id !== id),
      groups: state.groups.map(g => ({ ...g, teams: g.teams.filter(t => t.id !== id) }))
    }));
    await deleteTeam(id);
  },

  addMatch: async (match) => {
    const tempId = match.id;
    set(state => ({ matches: [...state.matches, match] }));
    
    try {
        const savedMatch = await createMatch({ 
            ...match, 
            team1Id: match.team1.id, 
            team2Id: match.team2.id,
            // winnerId not needed effectively for scheduled matches
        });
        
        // Swap temp ID with real ID
        set(state => ({
            matches: state.matches.map(m => m.id === tempId ? (savedMatch as Match) : m)
        }));
    } catch (e) {
        console.error("Failed to add match", e);
        // Rollback
        set(state => ({ matches: state.matches.filter(m => m.id !== tempId) }));
    }
  },

  updateMatch: async (id, updatedMatch) => {
    const previousMatches = get().matches;
    set(state => ({
       matches: state.matches.map(m => m.id === id ? { ...m, ...updatedMatch } : m)
    }));

    try {
        // Route to appropriate server action
        if (updatedMatch.status) {
            await updateMatchStatus(id, updatedMatch.status);
        }
        
        if (updatedMatch.result) {
            await updateMatchResult(id, updatedMatch.result);
        }

        // Details update (Venue, Date, Links)
        // Exclude status/result/id/teams from 'details' payload to avoid overwrites or errors
        const { status, result, id: _id, team1, team2, ...details } = updatedMatch;
        
        // Check if there are remaining keys (like venue, date, url)
        if (Object.keys(details).length > 0) {
            await updateMatchDetails(id, details);
        }
    } catch (e) {
        console.error("Failed to update match", e);
        // Rollback
        set({ matches: previousMatches });
    }
  },

  deleteMatch: async (id) => {
    set(state => ({ matches: state.matches.filter(m => m.id !== id) }));
    await deleteMatch(id);
  },

  addGroup: (group) => set(state => ({ groups: [...state.groups, group] })),

  addStadium: async (stadium) => {
     const tempId = stadium.id;
     set(state => ({ stadiums: [...state.stadiums, stadium] }));
     try {
         const savedStadium = await createStadium(stadium);
         set(state => ({
             stadiums: state.stadiums.map(s => s.id === tempId ? (savedStadium as Stadium) : s)
         }));
     } catch (e) {
         console.error("Failed to add stadium", e);
         set(state => ({ stadiums: state.stadiums.filter(s => s.id !== tempId) }));
     }
  },

  updateStadium: async (id, updatedStadium) => {
    const previousStadiums = get().stadiums;
    set(state => ({ stadiums: state.stadiums.map(s => s.id === id ? { ...s, ...updatedStadium } : s) }));
    try {
        await updateStadium(id, updatedStadium);
    } catch (e) {
        console.error("Failed to update stadium", e);
        set({ stadiums: previousStadiums });
    }
  },

  deleteStadium: async (id) => {
    set(state => ({ stadiums: state.stadiums.filter(s => s.id !== id) }));
    await deleteStadium(id);
  },

  hydrateGroups: () => {
    const { teams, groups } = get();
    // Re-distribute teams into groups based on team.group property
    set({
      groups: groups.map(g => ({
        ...g,
        teams: teams.filter(t => t.group === g.name)
      }))
    });
  }
}));
