import { pgTable, text, integer, timestamp, uuid, AnyPgColumn } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const teams = pgTable('teams', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  logo: text('logo'),
  group: text('group').notNull(),
  matchesPlayed: integer('matches_played').default(0).notNull(),
  wins: integer('wins').default(0).notNull(),
  losses: integer('losses').default(0).notNull(),
  points: integer('points').default(0).notNull(),
});

export const players = pgTable('players', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  role: text('role').notNull(), // 'Batsman' | 'Bowler' etc
  employeeId: text('employee_id'),
  teamId: uuid('team_id').references(() => teams.id, { onDelete: 'cascade' }).notNull(),
});

export const matches = pgTable('matches', {
  id: uuid('id').defaultRandom().primaryKey(),
  matchNumber: integer('match_number').notNull(),
  date: timestamp('date').notNull(),
  venue: text('venue').notNull(),
  status: text('status').default('scheduled').notNull(),
  youtubeUrl: text('youtube_url'),
  cricheroesUrl: text('cricheroes_url'),
  
  team1Id: uuid('team1_id').references(() => teams.id),
  team2Id: uuid('team2_id').references(() => teams.id),
  winnerId: uuid('winner_id').references(() => teams.id),
  
  // Results
  margin: text('margin'),
  team1Score: text('team1_score'),
  team2Score: text('team2_score'),

  // Bracket Mappings (Source Matches)
  team1SourceMatchId: uuid('team1_source_match_id').references((): AnyPgColumn => matches.id),
  team2SourceMatchId: uuid('team2_source_match_id').references((): AnyPgColumn => matches.id),
});

export const stadiums = pgTable('stadiums', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  location: text('location').notNull(),
  capacity: text('capacity'),
  image: text('image'),
  description: text('description'),
});

export const apiKeys = pgTable('api_keys', {
  id: uuid('id').defaultRandom().primaryKey(),
  keyHash: text('key_hash').notNull(),
  description: text('description'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Relations
export const teamsRelations = relations(teams, ({ many }) => ({
  players: many(players),
  homeMatches: many(matches, { relationName: 'homeMatches' }),
  awayMatches: many(matches, { relationName: 'awayMatches' }),
  wonMatches: many(matches, { relationName: 'wonMatches' }),
}));

export const playersRelations = relations(players, ({ one }) => ({
  team: one(teams, {
    fields: [players.teamId],
    references: [teams.id],
  }),
}));

export const matchesRelations = relations(matches, ({ one }) => ({
  team1: one(teams, {
    fields: [matches.team1Id],
    references: [teams.id],
    relationName: 'homeMatches' // team1 is the home team relationship
  }),
  team2: one(teams, {
    fields: [matches.team2Id],
    references: [teams.id],
    relationName: 'awayMatches'
  }),
  winner: one(teams, {
    fields: [matches.winnerId],
    references: [teams.id],
    relationName: 'wonMatches'
  }),
}));
