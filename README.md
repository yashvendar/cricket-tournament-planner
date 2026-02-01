# Cricket Tournament Planner 🏏

A modern, feature-rich Next.js application for planning and managing cricket tournaments with ease.

## Features

### 🎯 Core Features
- **Team Management**: Add, edit, and organize teams into groups
- **Match Scheduling**: Schedule matches with date, time, and venue
- **Group Standings**: View team rankings and points tables by group
- **Live Match Tracking**: Track live matches with real-time status indicators
- **YouTube Integration**: Embed YouTube live stream links for each match
- **Cricbuzz Integration**: Link to Cricbuzz for detailed scoring

### 🎨 Design Features
- Modern, cricket-themed UI with green gradient accents
- Responsive design that works on all devices
- Smooth animations and transitions
- shadcn/ui components for consistent, beautiful UI
- Dark mode support (coming soon)

### 📊 Tournament Features
- **Groups**: Organize teams into Group A, B, C, D
- **Points System**: Automatic points calculation
- **Match Status**: Scheduled, Live, and Completed states
- **Statistics**: Track wins, losses, and points for each team

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: Zustand with persistence
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### Adding Teams
1. Navigate to the "Teams" page
2. Click "Add Team"
3. Enter team name and select a group
4. Click "Add Team" to save

### Scheduling Matches
1. Go to the "Matches" page
2. Click "Schedule Match"
3. Fill in the match details:
   - Select Team 1 and Team 2
   - Choose date and time
   - Enter venue
   - (Optional) Add YouTube live stream URL
   - (Optional) Add Cricbuzz scoring URL
4. Click "Schedule Match"

### Viewing Groups
- Navigate to the "Groups" page to see team standings
- Teams are automatically sorted by points
- View wins, losses, and points for each team

## Project Structure

```
cricket-tournament-planner/
├── app/
│   ├── page.tsx              # Dashboard
│   ├── teams/page.tsx        # Teams management
│   ├── matches/page.tsx      # Match scheduling
│   ├── groups/page.tsx       # Group standings
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── ui/                   # shadcn/ui components
│   ├── team-card.tsx         # Team display card
│   ├── match-card.tsx        # Match display card
│   └── navigation.tsx        # Main navigation
├── lib/
│   ├── types.ts              # TypeScript types
│   ├── utils.ts              # Utility functions
│   └── store.ts              # Zustand state management
└── public/                   # Static assets
```

## Features in Detail

### YouTube Live Streaming
- Add YouTube URLs to matches for live streaming
- Automatic video ID extraction
- Direct links to watch matches live

### Cricbuzz Integration
- Link matches to Cricbuzz for detailed ball-by-ball commentary
- Before match start, users can view match details on Cricbuzz
- During and after matches, view complete scoring information

### State Persistence
- All data is automatically saved to browser localStorage
- Teams, matches, and groups persist across sessions
- No backend required for basic functionality

## Future Enhancements

- [ ] Player management within teams
- [ ] Knockout stage bracket visualization
- [ ] Match result entry and automatic points calculation
- [ ] Export tournament data
- [ ] Print-friendly formats
- [ ] Dark mode toggle
- [ ] Mobile app version
- [ ] Backend integration for multi-user tournaments

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this project for your tournaments!

---

Built with ❤️ for cricket enthusiasts
