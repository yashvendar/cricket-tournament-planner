import type { Team, Match } from './types';

// Extracted from the official fixtures image
export function generateFixtureTeams(): Team[] {
  const teams: Team[] = [];
  
  // All teams extracted from the bracket image
  const teamData = [
    // Round of 40 - Left Side (Group A & B qualifiers)
    { name: 'Goa Challengers', group: 'Group A' },
    { name: 'KSPL Bengaluru', group: 'Group A' },
    { name: 'ARCS LAB India', group: 'Group A' },
    { name: 'SCC-FAPS India', group: 'Group A' },
    { name: 'AKT XI', group: 'Group A' },
    { name: 'FMC XI India', group: 'Group A' },
    { name: 'Odisha Tigers', group: 'Group A' },
    { name: 'Jindal SAW India', group: 'Group A' },
    
    { name: 'Essar Oil India', group: 'Group B' },
    { name: 'Larsen and Toubro', group: 'Group B' },
    { name: 'Welspun India', group: 'Group B' },
    { name: 'Adani Mundra', group: 'Group B' },
    { name: 'IFFCO Aonla', group: 'Group B' },
    { name: 'HPCL XI India', group: 'Group B' },
    { name: 'ONGC XI India', group: 'Group B' },
    { name: 'IOCL XI India', group: 'Group B' },
    
    // Round of 40 - Right Side (Group C, D & E qualifiers)
    { name: 'SAIL XI India', group: 'Group C' },
    { name: 'JSW XI India', group: 'Group C' },
    { name: 'NTPC XI India', group: 'Group C' },
    { name: 'Power Grid India', group: 'Group C' },
    { name: 'BHEL XI India', group: 'Group C' },
    { name: 'Coal India', group: 'Group C' },
    { name: 'NMDC XI India', group: 'Group C' },
    { name: 'Tata Steel India', group: 'Group C' },
    
    { name: 'Oil India', group: 'Group D' },
    { name: 'GAIL XI India', group: 'Group D' },
    { name: 'BPCL XI India', group: 'Group D' },
    { name: 'Reliance India', group: 'Group D' },
    { name: 'IFFCO Phulpur', group: 'Group D' },
    { name: 'NFL XI India', group: 'Group D' },
    { name: 'RCF XI India', group: 'Group D' },
    { name: 'KRIBHCO India', group: 'Group D' },
    
    { name: 'GSFC XI India', group: 'Group E' },
    { name: 'GNFC XI India', group: 'Group E' },
    { name: 'FACT XI India', group: 'Group E' },
    { name: 'NFL Nangal', group: 'Group E' },
    { name: 'SAIL Bhilai', group: 'Group E' },
    { name: 'Tata Motors', group: 'Group E' },
    { name: 'L&T XI India', group: 'Group E' },
    { name: 'JSW XI Bellary', group: 'Group E' },
  ];

  teamData.forEach((data, index) => {
    teams.push({
      id: `team-${index + 1}`,
      name: data.name,
      group: data.group,
      players: [],
      matchesPlayed: 0,
      wins: 0,
      losses: 0,
      points: 0,
    });
  });

  return teams;
}

// Generate knockout matches based on the fixture bracket
export function generateKnockoutMatches(teams: Team[]): Match[] {
  const matches: Match[] = [];
  
  // Match timings from the image
  const matchTimings = [
    // Round of 40
    { round: 'r40', date: '15 Feb 2025', time: '09:00 AM' },
    { round: 'r40', date: '15 Feb 2025', time: '02:00 PM' },
    // Round of 20
    { round: 'r20', date: '16 Feb 2025', time: '09:00 AM' },
    { round: 'r20', date: '16 Feb 2025', time: '02:00 PM' },
    // Round of 10
    { round: 'r10', date: '17 Feb 2025', time: '09:00 AM' },
    { round: 'r10', date: '17 Feb 2025', time: '02:00 PM' },
    // Semi Finals
    { round: 'semi', date: '18 Feb 2025', time: '09:00 AM' },
    { round: 'semi', date: '18 Feb 2025', time: '02:00 PM' },
    // Finals
    { round: 'final', date: '19 Feb 2025', time: '02:00 PM' },
  ];

  // Round of 40 - 20 matches
  for (let i = 0; i < 20 && i * 2 + 1 < teams.length; i++) {
    const matchDate = new Date('2025-02-15');
    matchDate.setHours(i < 10 ? 9 : 14, 0, 0, 0);
    
    matches.push({
      id: `knockout-r40-${i + 1}`,
      matchNumber: i + 1,
      team1: teams[i * 2],
      team2: teams[i * 2 + 1],
      date: matchDate,
      venue: `Stadium ${(i % 5) + 1}`,
      status: 'scheduled',
      youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      cricheroesUrl: 'https://cricheroes.in/',
    });
  }

  return matches;
}

// Match schedule information extracted from image
export const tournamentSchedule = {
  roundOf40: {
    date: '15 Feb 2025',
    sessions: [
      { time: '09:00 AM', matches: 10 },
      { time: '02:00 PM', matches: 10 },
    ],
  },
  roundOf20: {
    date: '16 Feb 2025',
    sessions: [
      { time: '09:00 AM', matches: 5 },
      { time: '02:00 PM', matches: 5 },
    ],
  },
  roundOf10: {
    date: '17 Feb 2025',
    sessions: [
      { time: '09:00 AM', matches: 3 },
      { time: '02:00 PM', matches: 2 },
    ],
  },
  semiFinals: {
    date: '18 Feb 2025',
    sessions: [
      { time: '09:00 AM', matches: 1 },
      { time: '02:00 PM', matches: 1 },
    ],
  },
  finals: {
    date: '19 Feb 2025',
    sessions: [
      { time: '02:00 PM', matches: 1 },
    ],
  },
};
