# Quick Start Guide - Cricket Tournament Planner 🏏

## Your App is Ready! 🎉

The Cricket Tournament Planner is now running at **http://localhost:3000**

## What You've Built

A complete tournament management system with:

✅ **Team Management** - Add teams and organize them into groups
✅ **Match Scheduling** - Schedule matches with YouTube live streams
✅ **Live Scoring** - Link to Cricbuzz for ball-by-ball commentary
✅ **Group Standings** - Automatic points table generation
✅ **Modern UI** - Beautiful cricket-themed design with shadcn/ui

## How to Use

### 1. Add Teams First

1. Click on **"Teams"** in the navigation
2. Click **"Add Team"** button
3. Enter team name (e.g., "Mumbai Indians")
4. Select a group (Group A, B, C, or D)
5. Click **"Add Team"** to save

**Example Teams to Add:**
- Mumbai Indians (Group A)
- Chennai Super Kings (Group A)
- Royal Challengers (Group B)
- Delhi Capitals (Group B)

### 2. Schedule Matches

1. Go to **"Matches"** page
2. Click **"Schedule Match"**
3. Fill in the details:
   - **Team 1 & Team 2**: Select from your added teams
   - **Date & Time**: When the match will be played
   - **Venue**: Stadium name
   - **YouTube URL** (Optional): Live stream link
     - Example: `https://www.youtube.com/watch?v=VIDEO_ID`
   - **Cricbuzz URL** (Optional): Scoring link
     - Example: `https://www.cricbuzz.com/live-cricket-scores/...`
4. Click **"Schedule Match"**

### 3. View Group Standings

1. Navigate to **"Groups"** page
2. See all teams organized by their groups
3. View standings with:
   - **P**: Matches Played
   - **W**: Wins
   - **L**: Losses
   - **Pts**: Points

### 4. Dashboard Overview

The **Dashboard** shows:
- Total teams and matches
- Live matches (with pulsing indicator)
- Upcoming matches
- Quick action buttons

## Key Features

### YouTube Integration
When you add a YouTube URL to a match:
- Users can click "Watch Live" button
- Opens YouTube stream in new tab
- Perfect for tournament broadcasting

### Cricbuzz Integration
Add Cricbuzz URL for:
- Ball-by-ball commentary
- Detailed scorecards
- Before match: Preview and team info
- During match: Live scoring
- After match: Full scorecard

### Match Status
Matches can have three statuses:
- 🔵 **Scheduled** - Upcoming matches
- 🟢 **Live** - Currently playing (with animation)
- ⚪ **Completed** - Finished matches

### Data Persistence
- All data is saved automatically in your browser
- Refresh the page - your data stays!
- No backend needed for basic use

## Tips & Tricks

1. **Add teams before scheduling matches** - You need teams to create matches
2. **Use groups strategically** - Organize teams by skill level or region
3. **YouTube URLs** - Get the full URL from YouTube's share button
4. **Filter matches** - Use the filter badges on Matches page
5. **Search teams** - Use the search bar on Teams page

## What's Next?

You can extend this app with:
- Player management for each team
- Match result entry system
- Automatic points calculation
- Knockout bracket visualization
- Export tournament data
- Print-friendly formats

## Technical Details

**Built With:**
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Zustand (state management)
- Lucide React (icons)

**Running the App:**
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Run production build
```

## Need Help?

Check the main README.md for:
- Full feature documentation
- Project structure
- Contributing guidelines
- Future enhancements

---

**Enjoy managing your cricket tournament! 🏏🏆**
