import type { Team, Match } from './types';

// Generate 40 teams (8 per group)
export function generateSampleTeams(): Team[] {
  const groups = ['Group A', 'Group B', 'Group C', 'Group D', 'Group E'];
  const teams: Team[] = [];
  
  const teamNames = [
    // Group A
    'Mumbai Indians', 'Chennai Super Kings', 'Royal Challengers', 'Kolkata Knight Riders',
    'Delhi Capitals', 'Punjab Kings', 'Rajasthan Royals', 'Sunrisers Hyderabad',
    // Group B
    'Gujarat Titans', 'Lucknow Super Giants', 'Deccan Chargers', 'Pune Warriors',
    'Kochi Tuskers', 'Rising Pune', 'Gujarat Lions', 'Kings XI Punjab',
    // Group C
    'Mumbai Heroes', 'Chennai Warriors', 'Bangalore Strikers', 'Kolkata Tigers',
    'Delhi Daredevils', 'Punjab Legends', 'Rajasthan Kings', 'Hyderabad Hunters',
    // Group D
    'Gujarat Gladiators', 'Lucknow Lions', 'Deccan Dragons', 'Pune Panthers',
    'Kochi Knights', 'Rising Stars', 'Gujarat Giants', 'Kings United',
    // Group E
    'Mumbai Mavericks', 'Chennai Challengers', 'Bangalore Blasters', 'Kolkata Crusaders',
    'Delhi Dynamos', 'Punjab Power', 'Rajasthan Riders', 'Hyderabad Hawks',
  ];

  teamNames.forEach((name, index) => {
    const groupIndex = Math.floor(index / 8);
    const group = groups[groupIndex];
    
    // Simulate completed matches - each team has played 6-7 matches
    const matchesPlayed = 6 + (index % 2);
    const wins = Math.floor(Math.random() * (matchesPlayed + 1));
    const losses = matchesPlayed - wins;
    const points = wins * 2; // 2 points per win

    teams.push({
      id: `team-${index + 1}`,
      name,
      group,
      players: [],
      matchesPlayed,
      wins,
      losses,
      points,
    });
  });

  return teams;
}

// Generate matches - all completed except one per group
export function generateSampleMatches(teams: Team[]): Match[] {
  const matches: Match[] = [];
  const groups = ['Group A', 'Group B', 'Group C', 'Group D', 'Group E'];
  
  let matchId = 1;
  const now = new Date();

  groups.forEach((group, groupIndex) => {
    const groupTeams = teams.filter(t => t.group === group);
    
    // Generate round-robin matches (each team plays every other team once)
    // For 8 teams, that's 28 matches total (8 * 7 / 2)
    for (let i = 0; i < groupTeams.length; i++) {
      for (let j = i + 1; j < groupTeams.length; j++) {
        const team1 = groupTeams[i];
        const team2 = groupTeams[j];
        
        // Calculate match date (spread over past 30 days)
        const daysAgo = Math.floor(Math.random() * 30);
        const matchDate = new Date();
        matchDate.setDate(matchDate.getDate() - daysAgo);
        matchDate.setHours(14 + (matchId % 3) * 2, 0, 0, 0);

        // Last match in each group is scheduled (not completed)
        const isLastMatch = (i === groupTeams.length - 2 && j === groupTeams.length - 1);
        
        if (isLastMatch) {
          // This is the final pending match in the group
          const futureDate = new Date();
          futureDate.setDate(futureDate.getDate() + 1);
          futureDate.setHours(19, 0, 0, 0);
          
          matches.push({
            id: `match-${matchId}`,
            matchNumber: matchId,
            team1,
            team2,
            date: futureDate,
            venue: `Stadium ${groupIndex + 1}`,
            status: 'scheduled',
            youtubeUrl: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`,
            cricheroesUrl: `https://cricheroes.in/`,
          });
        } else {
          // Completed match
          const team1Won = Math.random() > 0.5;
          const team1Score = `${150 + Math.floor(Math.random() * 100)}/${Math.floor(Math.random() * 10)}`;
          const team2Score = `${150 + Math.floor(Math.random() * 100)}/${Math.floor(Math.random() * 10)}`;
          
          matches.push({
            id: `match-${matchId}`,
            matchNumber: matchId,
            team1,
            team2,
            date: matchDate,
            venue: `Stadium ${groupIndex + 1}`,
            status: 'completed',
            youtubeUrl: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`,
            cricheroesUrl: `https://cricheroes.in/`,
            result: {
              winner: team1Won ? team1 : team2,
              margin: team1Won 
                ? `${10 + Math.floor(Math.random() * 90)} runs`
                : `${1 + Math.floor(Math.random() * 9)} wickets`,
              team1Score,
              team2Score,
            },
          });
        }
        
        matchId++;
      }
    }
  });

  return matches;
}

// Generate knockout bracket matches with official team names
export function generateKnockoutBracket(teams: Team[]): Match[] {
  const matches: Match[] = [];
  let matchId = 1000;
  
  // Use the first 40 teams for knockout bracket
  const knockoutTeams = teams.slice(0, 40);
  
  // Round of 40 (20 matches) - Feb 15, 2025
  const r40Date = new Date('2025-02-15');
  for (let i = 0; i < 20 && i * 2 + 1 < knockoutTeams.length; i++) {
    const matchTime = i < 10 ? 9 : 14; // Morning or afternoon session
    r40Date.setHours(matchTime, 0, 0, 0);
    
    const team1Won = Math.random() > 0.5;
    matches.push({
      id: `knockout-r40-${i + 1}`,
      matchNumber: matchId++,
      team1: knockoutTeams[i * 2],
      team2: knockoutTeams[i * 2 + 1],
      date: new Date(r40Date),
      venue: `Stadium ${(i % 5) + 1}`,
      status: 'completed',
      youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      cricheroesUrl: 'https://cricheroes.in/',
      result: {
        winner: team1Won ? knockoutTeams[i * 2] : knockoutTeams[i * 2 + 1],
        margin: team1Won 
          ? `${10 + Math.floor(Math.random() * 90)} runs`
          : `${1 + Math.floor(Math.random() * 9)} wickets`,
        team1Score: `${150 + Math.floor(Math.random() * 100)}/${Math.floor(Math.random() * 10)}`,
        team2Score: `${150 + Math.floor(Math.random() * 100)}/${Math.floor(Math.random() * 10)}`,
      },
    });
  }
  
  // Get winners from Round of 40
  const r40Winners = matches.slice(0, 20).map(m => m.result!.winner);
  
  // Round of 20 (10 matches) - Feb 16, 2025
  const r20Date = new Date('2025-02-16');
  for (let i = 0; i < 10 && i * 2 + 1 < r40Winners.length; i++) {
    const matchTime = i < 5 ? 9 : 14;
    r20Date.setHours(matchTime, 0, 0, 0);
    
    const team1Won = Math.random() > 0.5;
    matches.push({
      id: `knockout-r20-${i + 1}`,
      matchNumber: matchId++,
      team1: r40Winners[i * 2],
      team2: r40Winners[i * 2 + 1],
      date: new Date(r20Date),
      venue: `Stadium ${(i % 5) + 1}`,
      status: 'completed',
      youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      cricheroesUrl: 'https://cricheroes.in/',
      result: {
        winner: team1Won ? r40Winners[i * 2] : r40Winners[i * 2 + 1],
        margin: team1Won 
          ? `${10 + Math.floor(Math.random() * 90)} runs`
          : `${1 + Math.floor(Math.random() * 9)} wickets`,
        team1Score: `${150 + Math.floor(Math.random() * 100)}/${Math.floor(Math.random() * 10)}`,
        team2Score: `${150 + Math.floor(Math.random() * 100)}/${Math.floor(Math.random() * 10)}`,
      },
    });
  }
  
  // Get winners from Round of 20
  const r20Winners = matches.slice(20, 30).map(m => m.result!.winner);
  
  // Round of 10 (5 matches) - Feb 17, 2025
  const r10Date = new Date('2025-02-17');
  for (let i = 0; i < 5 && i * 2 + 1 < r20Winners.length; i++) {
    const matchTime = i < 3 ? 9 : 14;
    r10Date.setHours(matchTime, 0, 0, 0);
    
    const team1Won = Math.random() > 0.5;
    matches.push({
      id: `knockout-r10-${i + 1}`,
      matchNumber: matchId++,
      team1: r20Winners[i * 2],
      team2: r20Winners[i * 2 + 1],
      date: new Date(r10Date),
      venue: `Stadium ${(i % 3) + 1}`,
      status: i < 3 ? 'completed' : 'scheduled',
      youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      cricheroesUrl: 'https://cricheroes.in/',
      ...(i < 3 && {
        result: {
          winner: team1Won ? r20Winners[i * 2] : r20Winners[i * 2 + 1],
          margin: team1Won 
            ? `${10 + Math.floor(Math.random() * 90)} runs`
            : `${1 + Math.floor(Math.random() * 9)} wickets`,
          team1Score: `${150 + Math.floor(Math.random() * 100)}/${Math.floor(Math.random() * 10)}`,
          team2Score: `${150 + Math.floor(Math.random() * 100)}/${Math.floor(Math.random() * 10)}`,
        },
      }),
    });
  }
  
  // Get winners from completed Round of 10 matches
  const r10Completed = matches.slice(30, 33).filter(m => m.status === 'completed');
  const r10Winners = r10Completed.map(m => m.result!.winner);
  
  // Semi Finals (2 matches) - Feb 18, 2025 - Scheduled
  if (r10Winners.length >= 2) {
    const semiDate = new Date('2025-02-18');
    
    // Semi Final 1
    semiDate.setHours(9, 0, 0, 0);
    matches.push({
      id: 'knockout-semi-1',
      matchNumber: matchId++,
      team1: r10Winners[0],
      team2: r10Winners[1],
      date: new Date(semiDate),
      venue: 'Main Stadium',
      status: 'scheduled',
      youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      cricheroesUrl: 'https://cricheroes.in/',
    });
    
    // Semi Final 2
    if (r10Winners.length >= 3) {
      semiDate.setHours(14, 0, 0, 0);
      matches.push({
        id: 'knockout-semi-2',
        matchNumber: matchId++,
        team1: r10Winners[2],
        team2: r10Winners.length >= 4 ? r10Winners[3] : r10Winners[0],
        date: new Date(semiDate),
        venue: 'Main Stadium',
        status: 'scheduled',
        youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        cricheroesUrl: 'https://cricheroes.in/',
      });
    }
  }
  
  // Finals - Feb 19, 2025 - Scheduled (TBD teams)
  const finalDate = new Date('2025-02-19');
  finalDate.setHours(14, 0, 0, 0);
  matches.push({
    id: 'knockout-final',
    matchNumber: matchId++,
    team1: r10Winners[0] || knockoutTeams[0],
    team2: r10Winners[1] || knockoutTeams[1],
    date: finalDate,
    venue: 'Grand Stadium',
    status: 'scheduled',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    cricheroesUrl: 'https://cricheroes.in/',
  });
  
  return matches;
}

