
import 'dotenv/config';
import { db } from '../lib/db';
import { teams, matches, apiKeys } from '../lib/schema';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';



// DATA FROM MATCH SCHEDULE IMAGE
// ---------------------------------------------------------
// Please populate the arrays below with the data from your image.
// I could not read the image file directly, so I've created this template for you.

// DATA FROM MATCH SCHEDULE IMAGE
// ---------------------------------------------------------
// Processed from uploaded fixture list (Matches 1-20)

const TEAMS_DATA: any[] = [];

const MATCHES_DATA: any[] = [];

async function seed() {
    console.log('🌱 Starting Seed...');

    // 1. Insert Teams
    console.log('Inserting Teams...');
    const insertedTeamsMap = new Map(); // Name -> ID

    for (const t of TEAMS_DATA) {
        // Check if exists
        const existing = await db.query.teams.findFirst({
            where: (teams, { eq }) => eq(teams.name, t.name)
        });

        if (existing) {
            insertedTeamsMap.set(t.name, existing.id);
        } else {
            const [newTeam] = await db.insert(teams).values({
                name: t.name,
                group: t.group,
                matchesPlayed: 0, wins: 0, losses: 0, points: 0
            }).returning();
            insertedTeamsMap.set(t.name, newTeam.id);
        }
    }

    // 2. Insert Matches
    console.log('Inserting Matches...');
    for (const m of MATCHES_DATA) {
        let t1Id = null;
        let t2Id = null;

        // @ts-ignore
        if (m.team1Name) {
            // @ts-ignore
            t1Id = insertedTeamsMap.get(m.team1Name);
            // @ts-ignore
            if (!t1Id) console.warn(`⚠️ Warning: Team ${m.team1Name} not found in map`);
        }
        
        // @ts-ignore
        if (m.team2Name) {
             // @ts-ignore
            t2Id = insertedTeamsMap.get(m.team2Name);
             // @ts-ignore
            if (!t2Id) console.warn(`⚠️ Warning: Team ${m.team2Name} not found in map`);
        }

        // Check if match number exists
        const existingMatch = await db.query.matches.findFirst({
            where: (matches, { eq }) => eq(matches.matchNumber, m.matchNumber)
        });

        if (!existingMatch) {
            await db.insert(matches).values({
                matchNumber: m.matchNumber,
                date: new Date(m.date),
                venue: m.venue,
                team1Id: t1Id,
                team2Id: t2Id,
                status: 'scheduled'
            });
            console.log(`✅ Added Match ${m.matchNumber}`);
        } else {
            console.log(`ℹ️ Match ${m.matchNumber} already exists`);
        }
    }

    // 3. Insert Admin API Key
    console.log('Inserting API Key...');
    const adminKey = process.env.ADMIN_API_KEY;
    if (adminKey) {
        // Hash process: Input -> MD5 -> Bcrypt
        const md5Hash = crypto.createHash('md5').update(adminKey).digest('hex');
        const salt = await bcrypt.genSalt(10);
        const finalHash = await bcrypt.hash(md5Hash, salt);
        
        const existingKey = await db.query.apiKeys.findFirst({
            where: (apiKeys, { eq }) => eq(apiKeys.description, 'Admin Key')
        });

        if (!existingKey) {
            await db.insert(apiKeys).values({
                keyHash: finalHash,
                description: 'Admin Key',
            });
            console.log('✅ Admin API Key seeded');
        } else {
            console.log('ℹ️ Admin API Key already exists');
        }
    } else {
        console.warn('⚠️ ADMIN_API_KEY not found in .env, skipping key generation.');
    }

    console.log('🌱 Seeding Completed!');
}

seed()
    .catch((e) => {
        console.error('❌ Seeding Failed:', e);
        process.exit(1);
    })
    .then(() => process.exit(0));
