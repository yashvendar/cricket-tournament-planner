# Cricket Tournament Planner 🏏

A premium, feature-rich web application for planning, managing, and visualizing cricket tournaments. Built with Next.js 15, Drizzle ORM, and a sleek, modern UI.

## Features

### 🎯 Core Features
- **Team Management**: Comprehensive team profiles, group assignments, and **editable team details**.
- **Player Rosters**: Manage player lists, roles, and employee IDs for each team.
- **Match Scheduling**: Full calendar scheduling with venues and dates.
- **Interactive Bracket**: Dynamic tournament tree provided by React Flow, visualizing the path to the championship.
- **Admin Dashboard**: Centralized control for mapping brackets, managing teams/players, and seeding data.
- **Group Standings**: Automatic points table calculation.

### 🚀 Modern Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Tailwind CSS with a custom "Cyber Sports" aesthetic
- **Visualization**: React Flow for bracket rendering
- **UI Components**: shadcn/ui & Radix Primitives
- **State Management**: Zustand
- **Icons**: Lucide React

### 💎 Premium Design
- **Glassmorphism**: Sleek, translucent cards and elements.
- **Animations**: Smooth transitions using `tailwindcss-animate`.
- **Responsive**: Fully optimized for desktop and mobile devices.

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL Database
- npm or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/cricket-tournament-planner.git
   cd cricket-tournament-planner
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/cricket_db"
   ADMIN_API_KEY="your_secret_admin_key"
   ```

4. **Initialize Database**
   Push the schema to your database:
   ```bash
   npx drizzle-kit push
   ```

5. **Seed Initial Data**
   Populate the database with the tournament schedule, teams, and initial matches:
   ```bash
   npm run db:seed
   ```

6. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the app.

## Admin Features

### Team & Roster Management
- **Add/Edit Teams**: Register new teams, update names, and assign groups.
- **Manage Rosters**: Add, remove, and update player details (Name, Role, Employee ID).

### Bracket Mapping
The unique **Bracket Mapping** feature allows administrators to link matches dynamically.
- Navigate to **Admin > Bracket**.
- Use the dropdowns to select "Source Matches" for upcoming knockout rounds.
- The visual bracket will update to reflect the tournament path.

## Project Structure

```
cricket-tournament-planner/
├── app/
│   ├── admin/              # Admin dashboard & tools
│   ├── bracket/            # Interactive Tournament Bracket
│   ├── groups/             # Group standings
│   ├── matches/            # Match list & filtering
│   ├── teams/              # Team profiles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Landing Dashboard
├── components/
│   ├── tournament-bracket-flow.tsx  # React Flow Bracket component
│   ├── ui/                 # Reusable UI components
│   └── ...
├── lib/
│   ├── schema.ts           # Drizzle ORM Schema
│   ├── store.ts            # Frontend State (Zustand)
│   └── types.ts            # Shared TypeScript interfaces
├── scripts/
│   └── seed-data.ts        # Database seeding script
└── public/                 # Static assets
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License. Built with ❤️ for cricket enthusiasts.
