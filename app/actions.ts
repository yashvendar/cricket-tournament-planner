'use server';

import { db } from '@/lib/db';
import { teams, matches, stadiums, players, apiKeys } from '@/lib/schema';
import { eq, desc, asc } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';

// --- Auth ---

export async function verifyAdminKey(inputKey: string) {
    const md5Hash = crypto.createHash('md5').update(inputKey).digest('hex');
    
    // Fetch Stored Hash
    const keyRecord = await db.query.apiKeys.findFirst({
        where: eq(apiKeys.description, 'Admin Key')
    });
    
    if (!keyRecord) {
        return { success: false, message: 'System error: No admin key configured. Please run seed script.' };
    }
    
    // Bcrypt Compare
    const isValid = await bcrypt.compare(md5Hash, keyRecord.keyHash);
    
    if (isValid) {
        (await cookies()).set('admin_session', 'true', { 
            httpOnly: true, 
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24 // 1 Day
        });
        return { success: true };
    } else {
        return { success: false, message: 'Invalid API Key' };
    }
}

async function ensureAuthenticated() {
  const cookieStore = await cookies();
  const session = cookieStore.get('admin_session');
  if (!session || session.value !== 'true') {
     throw new Error('Unauthorized: Admin access required');
  }
}

export async function checkAuthStatus() {
  const cookieStore = await cookies();
  const session = cookieStore.get('admin_session');
  return session?.value === 'true';
}



// --- Teams ---

export async function getTeams() {
  const allTeams = await db.query.teams.findMany({
    with: {
      players: true,
    },
    orderBy: [asc(teams.name)],
  });
  return allTeams;
}

export async function createTeam(data: any) {
  await ensureAuthenticated();
  const { players: playersData, ...teamData } = data;
  
  const result = await db.transaction(async (tx) => {
    // Insert Team
    const [newTeam] = await tx.insert(teams).values({
      name: teamData.name,
      logo: teamData.logo,
      group: teamData.group,
      matchesPlayed: 0,
      wins: 0,
      losses: 0,
      points: 0,
    }).returning();
    
    // Insert Players if any
    if (playersData && playersData.length > 0) {
      await tx.insert(players).values(playersData.map((p: any) => ({
        name: p.name,
        role: p.role,
        employeeId: p.employeeId,
        teamId: newTeam.id
      })));
    }
    
    // Return full object
    return await tx.query.teams.findFirst({
        where: eq(teams.id, newTeam.id),
        with: { players: true }
    });
  });

  revalidatePath('/admin');
  revalidatePath('/teams');
  return result;
}

// --- Team Updates ---

// 1. Update Team Details (Name, Group, Logo)
export async function updateTeamDetails(id: string, data: any) {
  await ensureAuthenticated();
  if (Object.keys(data).length > 0) {
    await db.update(teams).set(data).where(eq(teams.id, id));
  }
  
  revalidatePath('/admin');
  revalidatePath('/teams');
  
  return await db.query.teams.findFirst({
    where: eq(teams.id, id),
    with: { players: true }
  });
}

// 2. Update Team Roster (Full Sync)
export async function updateTeamRoster(id: string, playersData: any[]) {
    await ensureAuthenticated();
    await db.transaction(async (tx) => {
        // Delete existing players
        await tx.delete(players).where(eq(players.teamId, id));
        
        // Insert new players
        if (playersData && playersData.length > 0) {
            await tx.insert(players).values(playersData.map((p: any) => ({
                name: p.name,
                role: p.role,
                employeeId: p.employeeId,
                teamId: id
            })));
        }
    });

    revalidatePath('/admin');
    revalidatePath('/teams');

    return await db.query.teams.findFirst({
        where: eq(teams.id, id),
        with: { players: true }
    });
}

// Keep legacy for safety but map it to details effectively, or remove if confident. For refactor cleanliness, removing usage is better.
// But to avoid breakage in Store until Store is updated, I'll keep a proxy or just remove it and update store in next step.
// I will REPLACE updateTeam with these two. Store usage will break properly until I fix store.

export async function deleteTeam(id: string) {
  await ensureAuthenticated();
  await db.delete(teams).where(eq(teams.id, id));
  revalidatePath('/admin');
  revalidatePath('/teams');
}


// --- Matches ---

export async function getMatches() {
  const allMatches = await db.query.matches.findMany({
    with: {
      team1: { with: { players: true } },
      team2: { with: { players: true } },
      winner: { with: { players: true } },
    },
    orderBy: [asc(matches.date)],
  });
  
  // Transform to match frontend interface and handle TBD teams
  const tbdTeam = {
    id: 'tbd',
    name: 'TBD',
    group: '',
    players: [],
    matchesPlayed: 0,
    wins: 0,
    losses: 0,
    points: 0,
    logo: undefined
  };

  return allMatches.map(m => ({
    ...m,
    team1: m.team1 || tbdTeam,
    team2: m.team2 || tbdTeam,
    result: m.winner ? {
      winner: m.winner,
      margin: m.margin || '',
      team1Score: m.team1Score || '',
      team2Score: m.team2Score || ''
    } : undefined
  }));
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function toUuidOrNull(id: any): string | null {
  if (typeof id === 'string' && UUID_REGEX.test(id)) {
    return id;
  }
  return null;
}

export async function createMatch(data: any) {
  await ensureAuthenticated();
  const { team1Id, team2Id, winnerId, ...matchData } = data;
  
  const [newMatch] = await db.insert(matches).values({
    matchNumber: matchData.matchNumber,
    date: new Date(matchData.date), // Ensure Date
    venue: matchData.venue,
    status: matchData.status,
    team1Id: toUuidOrNull(team1Id),
    team2Id: toUuidOrNull(team2Id),
    // winnerId defaults null
  }).returning();
  
  // Return with relations
  const fullMatch = await db.query.matches.findFirst({
      where: eq(matches.id, newMatch.id),
      with: {
          team1: { with: { players: true } },
          team2: { with: { players: true } },
          winner: { with: { players: true } },
      }
  });

  // Transform to match frontend interface and handle TBD teams (reuse logic or extract utility if preferred, duplicating here for minimal diff)
  const tbdTeam = {
    id: 'tbd',
    name: 'TBD',
    group: '',
    players: [],
    matchesPlayed: 0,
    wins: 0,
    losses: 0,
    points: 0,
    logo: undefined
  };

  revalidatePath('/matches');
  revalidatePath('/bracket');
  return {
      ...fullMatch,
      team1: fullMatch?.team1 || tbdTeam,
      team2: fullMatch?.team2 || tbdTeam,
  };
}


// --- Match Updates ---

// 1. Update Match Details (Venue, Date, Links)
export async function updateMatchDetails(id: string, data: any) {
  await ensureAuthenticated();
  const updateData: any = { ...data };
  if (updateData.date) updateData.date = new Date(updateData.date);

  if (Object.keys(updateData).length > 0) {
    await db.update(matches).set(updateData).where(eq(matches.id, id));
  }
  
  revalidatePath('/matches');
  revalidatePath('/bracket');
  return getMatchById(id);
}

// 2. Update Match Status (Scheduled -> Live -> Completed)
export async function updateMatchStatus(id: string, status: string) {
    await ensureAuthenticated();
    await db.update(matches).set({ status }).where(eq(matches.id, id));
    revalidatePath('/matches');
    revalidatePath('/bracket');
    return getMatchById(id);
}

// 3. Update Match Result (Winner, Score, Margin)
export async function updateMatchResult(id: string, resultData: any) {
    await ensureAuthenticated();
    const { winnerId, margin, team1Score, team2Score } = resultData;
    
    await db.update(matches).set({
        winnerId,
        margin,
        team1Score,
        team2Score,
        status: 'completed' // Force completed if applying results
    }).where(eq(matches.id, id));
    
    revalidatePath('/matches');
    revalidatePath('/bracket');
    return getMatchById(id);
}

// Helper
async function getMatchById(id: string) {
  const m = await db.query.matches.findFirst({
    where: eq(matches.id, id),
    with: {
        team1: { with: { players: true } },
        team2: { with: { players: true } },
        winner: { with: { players: true } },
    }
  });
  
  const tbdTeam = {
    id: 'tbd', 
    name: 'TBD', 
    group: '', 
    players: [], 
    matchesPlayed:0, wins:0, losses:0, points:0 
  };
  
  return {
    ...m,
    team1: m?.team1 || tbdTeam,
    team2: m?.team2 || tbdTeam,
    result: m?.winner ? {
      winner: m.winner,
      margin: m.margin || '',
      team1Score: m.team1Score || '',
      team2Score: m.team2Score || ''
    } : undefined
  };
}

export async function deleteMatch(id: string) {
  await ensureAuthenticated();
  await db.delete(matches).where(eq(matches.id, id));
  revalidatePath('/matches');
  revalidatePath('/bracket');
}

// --- Stadiums ---

export async function getStadiums() {
  return await db.query.stadiums.findMany();
}

export async function createStadium(data: any) {
  await ensureAuthenticated();
  const { id, ...stadiumData } = data; // Exclude temp ID
  const [stadium] = await db.insert(stadiums).values(stadiumData).returning();
  revalidatePath('/admin');
  return stadium;
}

export async function updateStadium(id: string, data: any) {
  await ensureAuthenticated();
  const [stadium] = await db.update(stadiums).set(data).where(eq(stadiums.id, id)).returning();
  revalidatePath('/admin');
  return stadium;
}

export async function deleteStadium(id: string) {
  await ensureAuthenticated();
  await db.delete(stadiums).where(eq(stadiums.id, id));
  revalidatePath('/admin');
}
