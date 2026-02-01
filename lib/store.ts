import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TournamentStore, Team, Match, Group } from './types';

export const useTournamentStore = create<TournamentStore>()(
  persist(
    (set) => ({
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
      
      addTeam: (team) =>
        set((state) => ({
          teams: [...state.teams, team],
          groups: state.groups.map((group) =>
            group.name === team.group
              ? { ...group, teams: [...group.teams, team] }
              : group
          ),
        })),
      
      updateTeam: (id, updatedTeam) =>
        set((state) => ({
          teams: state.teams.map((team) =>
            team.id === id ? { ...team, ...updatedTeam } : team
          ),
        })),
      
      deleteTeam: (id) =>
        set((state) => ({
          teams: state.teams.filter((team) => team.id !== id),
          groups: state.groups.map((group) => ({
            ...group,
            teams: group.teams.filter((team) => team.id !== id),
          })),
        })),
      
      addMatch: (match) =>
        set((state) => ({ matches: [...state.matches, match] })),
      
      updateMatch: (id, updatedMatch) =>
        set((state) => ({
          matches: state.matches.map((match) =>
            match.id === id ? { ...match, ...updatedMatch } : match
          ),
        })),
      
      deleteMatch: (id) =>
        set((state) => ({
          matches: state.matches.filter((match) => match.id !== id),
        })),
      
      addGroup: (group) =>
        set((state) => ({ groups: [...state.groups, group] })),

      addStadium: (stadium) =>
        set((state) => ({ stadiums: [...state.stadiums, stadium] })),

      updateStadium: (id, updatedStadium) =>
        set((state) => ({
          stadiums: state.stadiums.map((stadium) =>
            stadium.id === id ? { ...stadium, ...updatedStadium } : stadium
          ),
        })),

      deleteStadium: (id) =>
        set((state) => ({
          stadiums: state.stadiums.filter((stadium) => stadium.id !== id),
        })),
    }),
    {
      name: 'cricket-tournament-storage',
    }
  )
);
