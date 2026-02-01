'use client';

import { useState } from 'react';
import { useTournamentStore } from '@/lib/store';
import {
    Plus,
    Trash2,
    Edit2,
    Users as UsersIcon,
    Calendar,
    Trophy,
    LayoutGrid,
    Settings,
    CheckCircle2,
    Activity,
    Save,
    X,
    Search,
    Youtube,
    MapPin
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import type { Team, Match, Player, MatchResult } from '@/lib/types';

type TabType = 'teams' | 'matches' | 'stadiums' | 'tournament';

export default function AdminPage() {
    const {
        teams, matches, groups, stadiums,
        addTeam, updateTeam, deleteTeam,
        addMatch, updateMatch, deleteMatch,
        addStadium, updateStadium, deleteStadium
    } = useTournamentStore();
    const [activeTab, setActiveTab] = useState<TabType>('teams');

    // Form States
    const [newTeam, setNewTeam] = useState({ name: '', group: 'Group A' });
    const [editingTeam, setEditingTeam] = useState<string | null>(null);

    const [matchSearch, setMatchSearch] = useState('');
    const [newMatch, setNewMatch] = useState({
        matchNumber: matches.length + 1,
        team1Id: '',
        team2Id: '',
        date: '',
        venue: 'Main Stadium',
        youtubeUrl: '',
        cricheroesUrl: ''
    });

    const [newStadium, setNewStadium] = useState({ name: '', location: '', capacity: '' });
    const [editingStadium, setEditingStadium] = useState<string | null>(null);

    const [editingMatch, setEditingMatch] = useState<string | null>(null);
    const [editingMatchInfo, setEditingMatchInfo] = useState<Match | null>(null);

    // Handlers for Teams
    const handleAddTeam = () => {
        if (!newTeam.name) return;
        const team: Team = {
            id: `team-${Date.now()}`,
            name: newTeam.name,
            group: newTeam.group,
            players: [],
            matchesPlayed: 0,
            wins: 0,
            losses: 0,
            points: 0
        };
        addTeam(team);
        setNewTeam({ name: '', group: 'Group A' });
    };

    // Handlers for Matches
    const handleAddMatch = () => {
        if (!newMatch.team1Id || !newMatch.team2Id || !newMatch.date) return;
        const t1 = teams.find(t => t.id === newMatch.team1Id);
        const t2 = teams.find(t => t.id === newMatch.team2Id);
        if (!t1 || !t2) return;

        const match: Match = {
            id: `match-${Date.now()}`,
            matchNumber: newMatch.matchNumber,
            team1: t1,
            team2: t2,
            date: new Date(newMatch.date),
            venue: newMatch.venue,
            status: 'scheduled',
            youtubeUrl: newMatch.youtubeUrl,
            cricheroesUrl: newMatch.cricheroesUrl
        };
        addMatch(match);
        setNewMatch({
            matchNumber: newMatch.matchNumber + 1,
            team1Id: '',
            team2Id: '',
            date: '',
            venue: 'Main Stadium',
            youtubeUrl: '',
            cricheroesUrl: ''
        });
    };

    const handleUpdateMatchStatus = (id: string, status: Match['status']) => {
        updateMatch(id, { status });
    };

    const handleUpdateResult = (matchId: string, winnerId: string, team1Score: string, team2Score: string, margin: string) => {
        const winner = teams.find(t => t.id === winnerId);
        if (!winner) return;

        const result: MatchResult = {
            winner,
            margin,
            team1Score,
            team2Score
        };
        updateMatch(matchId, { status: 'completed', result });
    };

    // Handlers for Stadiums
    const handleAddStadium = () => {
        if (!newStadium.name || !newStadium.location) return;
        const stadium = {
            id: `stadium-${Date.now()}`,
            name: newStadium.name,
            location: newStadium.location,
            capacity: newStadium.capacity,
            image: "https://images.unsplash.com/photo-1531415074968-055282036627?auto=format&fit=crop&q=80&w=2940&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        };
        addStadium(stadium);
        setNewStadium({ name: '', location: '', capacity: '' });
    };

    return (
        <div className="container mx-auto py-8 px-4 max-w-7xl">
            <header className="mb-6 md:mb-10">
                <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <Settings className="w-6 h-6 text-primary" />
                        </div>
                        <h1 className="text-2xl md:text-3xl font-black tracking-tighter uppercase text-white">Admin Center</h1>
                    </div>
                </div>
                <p className="text-sm md:text-base text-muted-foreground font-medium">Manage teams, matches, and tournament data.</p>
            </header>

            {/* Tab Navigation - Responsive Scroll */}
            <div className="w-full overflow-x-auto pb-2 mb-8 no-scrollbar">
                <div className="flex items-center gap-1 p-1 bg-white/[0.03] border border-white/10 rounded-xl w-fit min-w-full md:min-w-0">
                    <TabButton
                        active={activeTab === 'teams'}
                        onClick={() => setActiveTab('teams')}
                        icon={UsersIcon}
                        label="Teams"
                    />
                    <TabButton
                        active={activeTab === 'matches'}
                        onClick={() => setActiveTab('matches')}
                        icon={Calendar}
                        label="Matches"
                    />
                    <TabButton
                        active={activeTab === 'stadiums'}
                        onClick={() => setActiveTab('stadiums')}
                        icon={MapPin}
                        label="Stadiums"
                    />
                    <TabButton
                        active={activeTab === 'tournament'}
                        onClick={() => setActiveTab('tournament')}
                        icon={LayoutGrid}
                        label="Settings"
                    />
                </div>
            </div>

            {/* Matches Management */}
            {activeTab === 'matches' && (
                <div className="space-y-8 animate-in fade-in duration-500">
                    <Card className="glass-card border-white/10 shadow-2xl">
                        <CardHeader>
                            <CardTitle className="text-xl uppercase font-black tracking-tight">Create Match Fixture</CardTitle>
                            <CardDescription>Map matches between registered teams and set dates.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 items-end">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Match #</label>
                                    <Input
                                        type="number"
                                        className="bg-white/5 border-white/10 h-10 text-white"
                                        value={newMatch.matchNumber}
                                        onChange={(e) => setNewMatch({ ...newMatch, matchNumber: parseInt(e.target.value) || 0 })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Team 1</label>
                                    <select
                                        className="w-full bg-[#0F1117] border border-white/10 rounded-md p-2 text-sm text-white"
                                        value={newMatch.team1Id}
                                        onChange={(e) => setNewMatch({ ...newMatch, team1Id: e.target.value })}
                                    >
                                        <option value="">Select Team...</option>
                                        {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Team 2</label>
                                    <select
                                        className="w-full bg-[#0F1117] border border-white/10 rounded-md p-2 text-sm text-white"
                                        value={newMatch.team2Id}
                                        onChange={(e) => setNewMatch({ ...newMatch, team2Id: e.target.value })}
                                    >
                                        <option value="">Select Team...</option>
                                        {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Date & Time</label>
                                    <Input
                                        type="datetime-local"
                                        className="bg-white/5 border-white/10 h-10 text-white"
                                        value={newMatch.date}
                                        onChange={(e) => setNewMatch({ ...newMatch, date: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Venue</label>
                                    <Input
                                        className="bg-white/5 border-white/10 h-10 text-white"
                                        placeholder="e.g. Wankhede"
                                        value={newMatch.venue}
                                        onChange={(e) => setNewMatch({ ...newMatch, venue: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2 lg:col-span-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">YouTube Stream Link</label>
                                    <div className="relative">
                                        <Youtube className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />
                                        <Input
                                            className="bg-white/5 border-white/10 h-10 text-white pl-10"
                                            placeholder="https://youtube.com/live/..."
                                            value={newMatch.youtubeUrl}
                                            onChange={(e) => setNewMatch({ ...newMatch, youtubeUrl: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2 lg:col-span-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Cricheroes Score Link</label>
                                    <div className="relative">
                                        <Trophy className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                                        <Input
                                            className="bg-white/5 border-white/10 h-10 text-white pl-10"
                                            placeholder="https://cricheroes.in/..."
                                            value={newMatch.cricheroesUrl}
                                            onChange={(e) => setNewMatch({ ...newMatch, cricheroesUrl: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <Button onClick={handleAddMatch} className="font-bold uppercase tracking-wider h-10 lg:col-span-1">
                                    <Plus className="w-4 h-4 mr-2" /> Schedule
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="glass-card border-white/10 shadow-2xl overflow-hidden">
                        <CardHeader className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-white/5 pb-6 gap-6">
                            <div className="flex flex-col md:flex-row md:items-center gap-6 flex-1">
                                <div>
                                    <CardTitle className="text-xl uppercase font-black tracking-tight text-gradient">Match Schedule</CardTitle>
                                    <CardDescription>Monitor and update match status, scores, and results.</CardDescription>
                                </div>
                                <div className="relative flex-1 max-w-md">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/20 w-4 h-4" />
                                    <Input
                                        placeholder="Search by Match # or Team Name..."
                                        className="pl-10 h-10 bg-white/5 border-white/10 text-white transition-all focus:border-primary/50"
                                        value={matchSearch}
                                        onChange={(e) => setMatchSearch(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex gap-2 shrink-0">
                                <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/20 font-bold uppercase py-1 text-[10px]">Scheduled: {matches.filter(m => m.status === 'scheduled').length}</Badge>
                                <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 font-bold uppercase py-1 text-[10px]">Live: {matches.filter(m => m.status === 'live').length}</Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0">
                            {/* Desktop Table View */}
                            <div className="hidden md:block overflow-x-auto">
                                <Table>
                                    <TableHeader className="bg-white/[0.02]">
                                        <TableRow className="hover:bg-transparent border-white/5">
                                            <TableHead className="uppercase text-[11px] font-black tracking-widest text-white/30 pl-6 min-w-[180px]">Fixture</TableHead>
                                            <TableHead className="uppercase text-[11px] font-black tracking-widest text-white/30 text-center min-w-[120px]">Date</TableHead>
                                            <TableHead className="uppercase text-[11px] font-black tracking-widest text-white/30 text-center min-w-[100px]">Status</TableHead>
                                            <TableHead className="uppercase text-[11px] font-black tracking-widest text-white/30 text-center min-w-[140px]">Score Update</TableHead>
                                            <TableHead className="uppercase text-[11px] font-black tracking-widest text-white/30 text-right pr-6 min-w-[120px]">Action</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {(() => {
                                            const filtered = matches.filter(m => {
                                                const searchLower = matchSearch.toLowerCase();
                                                const matchNumStr = m.matchNumber?.toString() || "";
                                                return (
                                                    matchNumStr.includes(matchSearch) ||
                                                    m.team1.name.toLowerCase().includes(searchLower) ||
                                                    m.team2.name.toLowerCase().includes(searchLower)
                                                );
                                            });

                                            if (filtered.length === 0) {
                                                return (
                                                    <TableRow>
                                                        <TableCell colSpan={5} className="h-40 text-center text-white/20 font-medium italic">
                                                            {matchSearch ? 'No matches match your search.' : 'No matches scheduled.'}
                                                        </TableCell>
                                                    </TableRow>
                                                );
                                            }

                                            return filtered.map((match) => (
                                                <TableRow key={match.id} className="border-white/5 hover:bg-white/[0.01] transition-colors group">
                                                    <TableCell className="pl-6">
                                                        <div className="flex flex-col">
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-[10px] font-black bg-primary/20 text-primary px-1.5 py-0.5 rounded">M#{match.matchNumber}</span>
                                                                <span className="font-extrabold uppercase text-sm group-hover:text-primary transition-colors text-white">
                                                                    {match.team1.name} <span className="text-white/20 mx-1">vs</span> {match.team2.name}
                                                                </span>
                                                            </div>
                                                            <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold mt-1 pl-[38px]">{match.venue}</span>
                                                        </div>
                                                    </TableCell>
                                                    <TableCell className="text-center font-mono text-xs text-white/60">
                                                        {new Date(match.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                                                        <br />
                                                        {new Date(match.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        <div className="flex justify-center">
                                                            {match.status === 'scheduled' && (
                                                                <Badge variant="outline" className="bg-white/5 border-white/10 text-white/40 uppercase text-[10px] font-bold">Planned</Badge>
                                                            )}
                                                            {match.status === 'live' && (
                                                                <Badge variant="outline" className="bg-emerald-500/10 border-emerald-500/20 text-emerald-500 uppercase text-[10px] font-black animate-pulse">Live Now</Badge>
                                                            )}
                                                            {match.status === 'completed' && (
                                                                <Badge variant="outline" className="bg-primary/10 border-primary/20 text-primary uppercase text-[10px] font-black">Completed</Badge>
                                                            )}
                                                        </div>
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        {match.status === 'completed' && match.result ? (
                                                            <div className="flex flex-col items-center">
                                                                <span className="text-xs font-bold text-white/80">{match.result.team1Score} - {match.result.team2Score}</span>
                                                                <span className="text-[9px] uppercase font-black text-primary tracking-tighter mt-0.5">{match.result.winner.name} BY {match.result.margin}</span>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    className="h-5 text-[9px] font-black uppercase text-white/20 hover:text-primary transition-colors mt-1"
                                                                    onClick={() => setEditingMatch(match.id)}
                                                                >
                                                                    Edit Results
                                                                </Button>
                                                            </div>
                                                        ) : (
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                className="h-7 text-[10px] font-black tracking-widest uppercase hover:bg-primary/20 text-primary/80"
                                                                onClick={() => setEditingMatch(match.id)}
                                                            >
                                                                {match.status === 'live' ? 'Update Live Score' : 'Finalize Match'}
                                                            </Button>
                                                        )}
                                                    </TableCell>
                                                    <TableCell className="text-right pr-6">
                                                        <div className="flex justify-end gap-1">
                                                            {match.status === 'scheduled' && (
                                                                <Button
                                                                    variant="ghost"
                                                                    size="icon"
                                                                    className="h-8 w-8 text-emerald-500/60 hover:text-emerald-500 hover:bg-emerald-500/10"
                                                                    onClick={() => handleUpdateMatchStatus(match.id, 'live')}
                                                                    title="Go Live"
                                                                >
                                                                    <Activity className="w-4 h-4" />
                                                                </Button>
                                                            )}
                                                            {match.status === 'live' && (
                                                                <Button
                                                                    variant="ghost"
                                                                    size="icon"
                                                                    className="h-8 w-8 text-primary/60 hover:text-primary hover:bg-primary/10"
                                                                    onClick={() => handleUpdateMatchStatus(match.id, 'completed')}
                                                                    title="Complete Match"
                                                                >
                                                                    <CheckCircle2 className="w-4 h-4" />
                                                                </Button>
                                                            )}
                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                className="h-8 w-8 text-white/30 hover:text-white hover:bg-white/10"
                                                                onClick={() => setEditingMatchInfo(match)}
                                                                title="Edit Details"
                                                            >
                                                                <Edit2 className="w-4 h-4" />
                                                            </Button>
                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                className="h-8 w-8 text-white/30 hover:text-white hover:bg-white/10"
                                                                onClick={() => deleteMatch(match.id)}
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </Button>
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            ));
                                        })()}
                                    </TableBody>
                                </Table>
                            </div>

                            {/* Mobile Card View */}
                            <div className="block md:hidden divide-y divide-white/5">
                                {(() => {
                                    const filtered = matches.filter(m => {
                                        const searchLower = matchSearch.toLowerCase();
                                        const matchNumStr = m.matchNumber?.toString() || "";
                                        return (
                                            matchNumStr.includes(matchSearch) ||
                                            m.team1.name.toLowerCase().includes(searchLower) ||
                                            m.team2.name.toLowerCase().includes(searchLower)
                                        );
                                    });

                                    if (filtered.length === 0) {
                                        return (
                                            <div className="h-40 flex items-center justify-center text-white/20 font-medium italic px-6 text-center">
                                                {matchSearch ? 'No matches match your search.' : 'No matches scheduled.'}
                                            </div>
                                        );
                                    }

                                    return filtered.map((match) => (
                                        <div key={match.id} className="p-4 space-y-4">
                                            <div className="flex justify-between items-start">
                                                <div className="space-y-1.5">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-[9px] font-black bg-primary/20 text-primary px-1.5 py-0.5 rounded leading-none">M#{match.matchNumber}</span>
                                                        <p className="font-extrabold uppercase text-white leading-tight">
                                                            {match.team1.name} <span className="text-white/20">vs</span> {match.team2.name}
                                                        </p>
                                                    </div>
                                                    <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold pl-[38px]">{match.venue}</p>
                                                </div>
                                                <div className="flex flex-col items-end gap-2">
                                                    {match.status === 'scheduled' && (
                                                        <Badge variant="outline" className="bg-white/5 border-white/10 text-white/40 uppercase text-[9px] font-bold">Planned</Badge>
                                                    )}
                                                    {match.status === 'live' && (
                                                        <Badge variant="outline" className="bg-emerald-500/10 border-emerald-500/20 text-emerald-500 uppercase text-[9px] font-black animate-pulse">Live Now</Badge>
                                                    )}
                                                    {match.status === 'completed' && (
                                                        <Badge variant="outline" className="bg-primary/10 border-primary/20 text-primary uppercase text-[9px] font-black">Completed</Badge>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between py-3 border-y border-white/5">
                                                <div className="font-mono text-[10px] text-white/60">
                                                    {new Date(match.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })} •
                                                    {new Date(match.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}
                                                </div>
                                                <div>
                                                    {match.status === 'completed' && match.result ? (
                                                        <div className="flex flex-col items-end">
                                                            <span className="text-xs font-bold text-white/80">{match.result.team1Score} - {match.result.team2Score}</span>
                                                            <span className="text-[8px] uppercase font-black text-primary tracking-tighter">{match.result.winner.name} BY {match.result.margin}</span>
                                                        </div>
                                                    ) : (
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="h-6 text-[9px] font-black tracking-widest uppercase hover:bg-primary/20 text-primary/80 px-2"
                                                            onClick={() => setEditingMatch(match.id)}
                                                        >
                                                            {match.status === 'live' ? 'Score' : 'Finalize'}
                                                        </Button>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="flex justify-end gap-2">
                                                {match.status === 'scheduled' && (
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="h-8 border-emerald-500/20 bg-emerald-500/5 text-emerald-500 font-bold uppercase text-[10px]"
                                                        onClick={() => handleUpdateMatchStatus(match.id, 'live')}
                                                    >
                                                        <Activity className="w-3 h-3 mr-2" /> Go Live
                                                    </Button>
                                                )}
                                                {match.status === 'live' && (
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="h-8 border-primary/20 bg-primary/5 text-primary font-bold uppercase text-[10px]"
                                                        onClick={() => handleUpdateMatchStatus(match.id, 'completed')}
                                                    >
                                                        <CheckCircle2 className="w-3 h-3 mr-2" /> Complete
                                                    </Button>
                                                )}
                                                {match.status === 'completed' && (
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-8 text-white/20 font-bold uppercase text-[10px]"
                                                        onClick={() => setEditingMatch(match.id)}
                                                    >
                                                        Edit Result
                                                    </Button>
                                                )}
                                                {match.cricheroesUrl && (
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="h-8 border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 text-emerald-500 font-bold uppercase text-[10px]"
                                                        onClick={() => window.open(match.cricheroesUrl, '_blank')}
                                                    >
                                                        <Trophy className="w-3 h-3 mr-2" />
                                                        Cricheroes
                                                    </Button>
                                                )}
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-8 text-white/20 font-bold uppercase text-[10px]"
                                                    onClick={() => setEditingMatchInfo(match)}
                                                >
                                                    Edit
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-8 text-destructive/60 font-bold uppercase text-[10px]"
                                                    onClick={() => deleteMatch(match.id)}
                                                >
                                                    Delete
                                                </Button>
                                            </div>
                                        </div>
                                    ));
                                })()}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* Stadiums Management */}
            {activeTab === 'stadiums' && (
                <div className="space-y-8 animate-in fade-in duration-500">
                    <Card className="glass-card border-white/10 shadow-2xl">
                        <CardHeader>
                            <CardTitle className="text-xl uppercase font-black tracking-tight">Add New Stadium</CardTitle>
                            <CardDescription>Register tournament venues and ground details.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col md:flex-row gap-4 items-end">
                                <div className="space-y-2 flex-1">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Stadium Name</label>
                                    <Input
                                        className="bg-white/5 border-white/10 h-10 text-white"
                                        placeholder="e.g. Narendra Modi Stadium"
                                        value={newStadium.name}
                                        onChange={(e) => setNewStadium({ ...newStadium, name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2 flex-1">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Location</label>
                                    <Input
                                        className="bg-white/5 border-white/10 h-10 text-white"
                                        placeholder="e.g. Ahmedabad, Gujarat"
                                        value={newStadium.location}
                                        onChange={(e) => setNewStadium({ ...newStadium, location: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2 w-full md:w-32">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Capacity</label>
                                    <Input
                                        className="bg-white/5 border-white/10 h-10 text-white"
                                        placeholder="130,000"
                                        value={newStadium.capacity}
                                        onChange={(e) => setNewStadium({ ...newStadium, capacity: e.target.value })}
                                    />
                                </div>
                                <Button onClick={handleAddStadium} className="font-bold uppercase tracking-wider h-10 w-full md:w-auto">
                                    <Plus className="w-4 h-4 mr-2" /> Add Stadium
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="glass-card border-white/10 shadow-2xl overflow-hidden">
                        <CardHeader className="border-b border-white/5 pb-6">
                            <CardTitle className="text-xl uppercase font-black tracking-tight text-gradient">Registered Stadiums</CardTitle>
                            <CardDescription>Manage venue details and availability.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader className="bg-white/[0.02]">
                                        <TableRow className="hover:bg-transparent border-white/5">
                                            <TableHead className="uppercase text-[11px] font-black tracking-widest text-white/30 pl-6">Stadium Details</TableHead>
                                            <TableHead className="uppercase text-[11px] font-black tracking-widest text-white/30">Location</TableHead>
                                            <TableHead className="uppercase text-[11px] font-black tracking-widest text-white/30">Capacity</TableHead>
                                            <TableHead className="uppercase text-[11px] font-black tracking-widest text-white/30 text-right pr-6">Action</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {stadiums.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={4} className="h-40 text-center text-white/20 font-medium italic">
                                                    No stadiums added yet. Add your first venue!
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            stadiums.map((stadium) => (
                                                <TableRow key={stadium.id} className="border-white/5 hover:bg-white/[0.01] transition-colors group">
                                                    <TableCell className="pl-6 font-bold text-white uppercase tracking-tight">
                                                        {stadium.name}
                                                    </TableCell>
                                                    <TableCell className="text-white/60 text-xs font-medium uppercase tracking-widest">
                                                        {stadium.location}
                                                    </TableCell>
                                                    <TableCell className="text-white/40 text-xs font-mono">
                                                        {stadium.capacity || 'N/A'}
                                                    </TableCell>
                                                    <TableCell className="text-right pr-6">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-8 w-8 text-white/30 hover:text-white hover:bg-white/10"
                                                            onClick={() => deleteStadium(stadium.id)}
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* Teams Management */}
            {activeTab === 'teams' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
                    <Card className="lg:col-span-1 glass-card border-white/10 shadow-2xl h-fit">
                        <CardHeader>
                            <CardTitle className="text-xl uppercase font-black tracking-tight">Add New Team</CardTitle>
                            <CardDescription>Register a new team for the tournament.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Team Name</label>
                                <Input
                                    placeholder="Enter team name..."
                                    className="bg-white/5 border-white/10 text-white"
                                    value={newTeam.name}
                                    onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Group Assignment</label>
                                <select
                                    className="w-full bg-[#0F1117] border border-white/10 rounded-md p-2 text-sm text-white appearance-none outline-none focus:ring-1 focus:ring-primary"
                                    value={newTeam.group}
                                    onChange={(e) => setNewTeam({ ...newTeam, group: e.target.value })}
                                >
                                    {groups.map(g => <option key={g.name} value={g.name} className="bg-[#0F1117]">{g.name}</option>)}
                                </select>
                            </div>
                            <Button onClick={handleAddTeam} className="w-full mt-4 font-bold uppercase tracking-wider">
                                <Plus className="w-4 h-4 mr-2" /> Create Team
                            </Button>
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-2 glass-card border-white/10 shadow-2xl min-h-[500px]">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-xl uppercase font-black tracking-tight text-gradient">
                                    {editingTeam ? `Roster: ${teams.find(t => t.id === editingTeam)?.name}` : 'Registered Teams'}
                                </CardTitle>
                                <CardDescription>
                                    {editingTeam ? 'Manage player profiles and roles.' : 'Manage current participating teams and rosters.'}
                                </CardDescription>
                            </div>
                            <div className="flex gap-2">
                                {editingTeam && (
                                    <Button variant="ghost" size="sm" onClick={() => setEditingTeam(null)} className="h-8 font-bold uppercase text-[10px]">
                                        <X className="w-3 h-3 mr-1" /> Back to Teams
                                    </Button>
                                )}
                                <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary">
                                    {editingTeam ? `Players: ${teams.find(t => t.id === editingTeam)?.players.length}` : `Total: ${teams.length}`}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {!editingTeam ? (
                                <>
                                    {/* Desktop Table View */}
                                    <div className="hidden md:block overflow-x-auto">
                                        <Table>
                                            <TableHeader>
                                                <TableRow className="hover:bg-transparent border-white/5">
                                                    <TableHead className="uppercase text-[11px] font-black tracking-widest text-white/30 min-w-[150px]">Team Name</TableHead>
                                                    <TableHead className="uppercase text-[11px] font-black tracking-widest text-white/30 min-w-[100px]">Group</TableHead>
                                                    <TableHead className="uppercase text-[11px] font-black tracking-widest text-white/30 min-w-[80px]">Players</TableHead>
                                                    <TableHead className="uppercase text-[11px] font-black tracking-widest text-white/30 text-right min-w-[120px]">Actions</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {teams.length === 0 ? (
                                                    <TableRow>
                                                        <TableCell colSpan={4} className="h-40 text-center text-white/20 font-medium">
                                                            No teams registered yet.
                                                        </TableCell>
                                                    </TableRow>
                                                ) : teams.map((team) => (
                                                    <TableRow key={team.id} className="border-white/5 hover:bg-white/[0.02] transition-colors">
                                                        <TableCell className="font-bold uppercase tracking-tight text-white">{team.name}</TableCell>
                                                        <TableCell>
                                                            <Badge variant="outline" className="text-[10px] uppercase border-white/10 bg-white/5 text-white/60">
                                                                {team.group}
                                                            </Badge>
                                                        </TableCell>
                                                        <TableCell className="font-mono text-sm text-white/60">{team.players.length}</TableCell>
                                                        <TableCell className="text-right space-x-2">
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                className="h-8 px-3 font-bold uppercase text-[10px] hover:bg-primary/20 text-primary"
                                                                onClick={() => setEditingTeam(team.id)}
                                                            >
                                                                <Plus className="w-3 h-3 mr-1" /> Roster
                                                            </Button>
                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                className="h-8 w-8 hover:bg-destructive/20 text-destructive/80"
                                                                onClick={() => deleteTeam(team.id)}
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>

                                    {/* Mobile Card View */}
                                    <div className="block md:hidden space-y-3">
                                        {teams.length === 0 ? (
                                            <div className="py-12 text-center text-white/20 font-medium italic">
                                                No teams registered yet.
                                            </div>
                                        ) : teams.map((team) => (
                                            <div key={team.id} className="p-4 bg-white/[0.03] border border-white/5 rounded-xl space-y-3">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h4 className="font-black uppercase tracking-tight text-white">{team.name}</h4>
                                                        <Badge variant="outline" className="text-[9px] uppercase border-white/10 bg-white/5 text-white/40 mt-1">
                                                            {team.group}
                                                        </Badge>
                                                    </div>
                                                    <div className="text-right">
                                                        <span className="text-[10px] font-black uppercase tracking-widest text-white/20 block">Players</span>
                                                        <span className="text-xl font-black text-primary">{team.players.length}</span>
                                                    </div>
                                                </div>
                                                <div className="flex gap-2 pt-2 border-t border-white/5">
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="flex-1 h-9 font-black uppercase text-[10px] border-primary/20 bg-primary/5 text-primary"
                                                        onClick={() => setEditingTeam(team.id)}
                                                    >
                                                        <Plus className="w-3 h-3 mr-2" /> Manage Roster
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-9 w-9 text-destructive/60 hover:text-destructive hover:bg-destructive/10"
                                                        onClick={() => deleteTeam(team.id)}
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end p-4 bg-white/[0.02] border border-white/5 rounded-xl">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 uppercase">Player Name</label>
                                            <Input id="playerName" placeholder="Enter name..." className="bg-white/5 border-white/10 text-white" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 uppercase">Role</label>
                                            <select id="playerRole" className="w-full h-10 bg-[#0F1117] border border-white/10 rounded-md p-2 text-sm text-white">
                                                <option value="Batsman">Batsman</option>
                                                <option value="Bowler">Bowler</option>
                                                <option value="All-rounder">All-rounder</option>
                                                <option value="Wicket-keeper">Wicket-keeper</option>
                                            </select>
                                        </div>
                                        <Button
                                            className="font-bold uppercase tracking-widest h-10"
                                            onClick={() => {
                                                const name = (document.getElementById('playerName') as HTMLInputElement).value;
                                                const role = (document.getElementById('playerRole') as HTMLSelectElement).value as Player['role'];
                                                if (!name) return;

                                                const team = teams.find(t => t.id === editingTeam);
                                                if (team) {
                                                    const player: Player = { id: `p-${Date.now()}`, name, role };
                                                    updateTeam(editingTeam, { players: [...team.players, player] });
                                                    (document.getElementById('playerName') as HTMLInputElement).value = '';
                                                }
                                            }}
                                        >
                                            Add Player
                                        </Button>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {teams.find(t => t.id === editingTeam)?.players.length === 0 ? (
                                            <div className="col-span-2 h-40 flex items-center justify-center border border-dashed border-white/10 rounded-xl text-white/20 italic">
                                                No players added to this team yet.
                                            </div>
                                        ) : teams.find(t => t.id === editingTeam)?.players.map((player) => (
                                            <div key={player.id} className="flex items-center justify-between p-4 bg-white/[0.03] border border-white/5 rounded-xl group hover:border-white/10 transition-colors">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black uppercase text-[10px] border border-primary/20">
                                                        {player.name.substring(0, 2)}
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="font-bold text-sm text-white/90">{player.name}</span>
                                                        <span className="text-[9px] font-black uppercase tracking-widest text-primary/60">{player.role}</span>
                                                    </div>
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 text-white/10 hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-all"
                                                    onClick={() => {
                                                        const team = teams.find(t => t.id === editingTeam);
                                                        if (team) {
                                                            updateTeam(editingTeam, { players: team.players.filter(p => p.id !== player.id) });
                                                        }
                                                    }}
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* Tournament Data Management */}
            {activeTab === 'tournament' && (
                <div className="space-y-8 animate-in fade-in duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <StatCard label="Total Teams" value={teams.length} icon={UsersIcon} color="text-primary" />
                        <StatCard label="Live Matches" value={matches.filter(m => m.status === 'live').length} icon={Activity} color="text-emerald-500" />
                        <StatCard label="Completed" value={matches.filter(m => m.status === 'completed').length} icon={CheckCircle2} color="text-blue-500" />
                        <StatCard label="Total Players" value={teams.reduce((acc, t) => acc + t.players.length, 0)} icon={UsersIcon} color="text-amber-500" />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <Card className="lg:col-span-2 glass-card border-white/10 shadow-2xl h-fit overflow-hidden">
                            <CardHeader className="border-b border-white/5 bg-white/[0.01]">
                                <CardTitle className="text-xl uppercase font-black tracking-tight text-white">Tournament Settings</CardTitle>
                                <CardDescription>Global configuration for the current tournament session.</CardDescription>
                            </CardHeader>
                            <CardContent className="p-6 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Tournament Name</label>
                                        <Input placeholder="e.g. Summer Premier League 2026" className="bg-white/5 border-white/10 text-white" defaultValue="Inter-Collegiate Cricket Championship" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Season / Year</label>
                                        <Input placeholder="e.g. 2026 Season" className="bg-white/5 border-white/10 text-white" defaultValue="2026 Standard Edition" />
                                    </div>
                                </div>
                                <div className="p-4 bg-primary/5 border border-primary/10 rounded-xl">
                                    <div className="flex items-start gap-4">
                                        <div className="p-2 bg-primary/20 rounded-lg">
                                            <Trophy className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm uppercase tracking-tight text-white/90">Tournament Status: Active</h4>
                                            <p className="text-xs text-white/40 mt-1">Live updates are being broadcasted to all users. Bracket synchronization is enabled.</p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="glass-card border-white/10 shadow-2xl h-fit">
                            <CardHeader>
                                <CardTitle className="text-xl uppercase font-black tracking-tight text-destructive/80">Maintenance</CardTitle>
                                <CardDescription>Bulk actions and data synchronization.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <Button
                                    variant="outline"
                                    className="w-full justify-start gap-3 border-white/10 bg-white/5 hover:bg-primary/20 hover:text-white transition-all font-bold uppercase text-[10px] tracking-widest py-6 text-white/80"
                                    onClick={() => {
                                        // Sample Seeding Data
                                        const sampleTeams: Team[] = [
                                            { id: 't1', name: 'Mumbai Indians', group: 'Group A', players: [], matchesPlayed: 0, wins: 0, losses: 0, points: 0 },
                                            { id: 't2', name: 'CSK Super-Kings', group: 'Group A', players: [], matchesPlayed: 0, wins: 0, losses: 0, points: 0 },
                                            { id: 't3', name: 'RCB Challengers', group: 'Group B', players: [], matchesPlayed: 0, wins: 0, losses: 0, points: 0 },
                                            { id: 't4', name: 'Gujarat Titans', group: 'Group B', players: [], matchesPlayed: 0, wins: 0, losses: 0, points: 0 }
                                        ];
                                        sampleTeams.forEach(t => addTeam(t));

                                        const sampleMatches: Match[] = [
                                            {
                                                id: 'm1',
                                                matchNumber: matches.length + 1, // Added matchNumber
                                                team1: sampleTeams[0],
                                                team2: sampleTeams[1],
                                                date: new Date(),
                                                venue: 'Wankhede Stadium',
                                                status: 'live'
                                            }
                                        ];
                                        sampleMatches.forEach(m => addMatch(m));
                                        alert('Sample Data Seeded Successfully!');
                                    }}
                                >
                                    <Activity className="w-4 h-4 text-emerald-500" /> Seed Sample Data
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full justify-start gap-3 border-white/10 bg-white/5 hover:bg-destructive/10 hover:text-destructive transition-all font-bold uppercase text-[10px] tracking-widest py-6 text-white/80"
                                    onClick={() => {
                                        if (confirm('Are you sure you want to clear all tournament data?')) {
                                            window.location.reload();
                                        }
                                    }}
                                >
                                    <Trash2 className="w-4 h-4" /> Reset Tournament Data
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            )}

            {/* Match Update Modal Simulation */}
            {editingMatch && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
                    <Card className="w-full max-w-md glass-card border-primary/20 shadow-[0_0_50px_rgba(3,105,161,0.2)]">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="uppercase font-black text-xl text-white">
                                    {matches.find(m => m.id === editingMatch)?.status === 'completed' ? 'Edit Match Results' : 'Finalize Match'}
                                </CardTitle>
                                <CardDescription>Enter scores and margin for match completion.</CardDescription>
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => setEditingMatch(null)}>
                                <X className="w-5 h-5" />
                            </Button>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {(() => {
                                const m = matches.find(m => m.id === editingMatch);
                                if (!m) return null;
                                return (
                                    <>
                                        <div className="p-3 bg-white/5 rounded-lg border border-white/10 text-center mb-4">
                                            <span className="font-bold uppercase tracking-tight text-primary">
                                                {m.team1.name} <span className="text-white/20 mx-2">vs</span> {m.team2.name}
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-white/40">{m.team1.name} Score</label>
                                                <Input id="t1Score" placeholder="e.g. 185/4" className="bg-white/5 border-white/10 text-white" defaultValue={m.result?.team1Score} />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-white/40">{m.team2.name} Score</label>
                                                <Input id="t2Score" placeholder="e.g. 180/8" className="bg-white/5 border-white/10 text-white" defaultValue={m.result?.team2Score} />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Select Winner</label>
                                            <select id="winnerSelect" className="w-full bg-[#0F1117] border border-white/10 rounded-md p-2 text-sm text-white" defaultValue={m.result?.winner.id}>
                                                <option value={m.team1.id}>{m.team1.name}</option>
                                                <option value={m.team2.id}>{m.team2.name}</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Winning Margin</label>
                                            <Input id="margin" placeholder="e.g. 5 runs / 3 wickets" className="bg-white/5 border-white/10 text-white" defaultValue={m.result?.margin} />
                                        </div>
                                        <Button
                                            className="w-full mt-2 font-black uppercase tracking-widest"
                                            onClick={() => {
                                                const t1S = (document.getElementById('t1Score') as HTMLInputElement).value;
                                                const t2S = (document.getElementById('t2Score') as HTMLInputElement).value;
                                                const winnerId = (document.getElementById('winnerSelect') as HTMLSelectElement).value;
                                                const margin = (document.getElementById('margin') as HTMLInputElement).value;

                                                handleUpdateResult(editingMatch, winnerId, t1S, t2S, margin);
                                                setEditingMatch(null);
                                            }}
                                        >
                                            <Save className="w-4 h-4 mr-2" /> Save Results
                                        </Button>
                                    </>
                                );
                            })()}
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* Match Info Update Modal */}
            {editingMatchInfo && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
                    <Card className="w-full max-w-md glass-card border-primary/20 shadow-[0_0_50px_rgba(3,105,161,0.2)]">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="uppercase font-black text-xl text-white">Edit Match Details</CardTitle>
                                <CardDescription>Update venue, time, and links.</CardDescription>
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => setEditingMatchInfo(null)}>
                                <X className="w-5 h-5" />
                            </Button>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="p-3 bg-white/5 rounded-lg border border-white/10 text-center">
                                <span className="font-bold uppercase tracking-tight text-primary">
                                    M#{editingMatchInfo.matchNumber}: {editingMatchInfo.team1.name} vs {editingMatchInfo.team2.name}
                                </span>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Venue</label>
                                <Input
                                    id="infoVenue"
                                    placeholder="Venue name"
                                    className="bg-white/5 border-white/10 text-white"
                                    defaultValue={editingMatchInfo.venue}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Date & Time</label>
                                <Input
                                    id="infoDate"
                                    type="datetime-local"
                                    className="bg-white/5 border-white/10 text-white"
                                    defaultValue={new Date(editingMatchInfo.date).toISOString().slice(0, 16)}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-white/40">YouTube Stream Link</label>
                                <div className="relative">
                                    <Youtube className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />
                                    <Input
                                        id="infoYoutube"
                                        placeholder="https://youtube.com/..."
                                        className="bg-white/5 border-white/10 text-white pl-10"
                                        defaultValue={editingMatchInfo.youtubeUrl}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Cricheroes Score Link</label>
                                <div className="relative">
                                    <Trophy className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                                    <Input
                                        id="infoCricheroes"
                                        placeholder="https://cricheroes.in/..."
                                        className="bg-white/5 border-white/10 text-white pl-10"
                                        defaultValue={editingMatchInfo.cricheroesUrl}
                                    />
                                </div>
                            </div>

                            <Button
                                className="w-full mt-2 font-black uppercase tracking-widest"
                                onClick={() => {
                                    const venue = (document.getElementById('infoVenue') as HTMLInputElement).value;
                                    const date = (document.getElementById('infoDate') as HTMLInputElement).value;
                                    const ytUrl = (document.getElementById('infoYoutube') as HTMLInputElement).value;
                                    const chUrl = (document.getElementById('infoCricheroes') as HTMLInputElement).value;

                                    updateMatch(editingMatchInfo.id, {
                                        venue,
                                        date: new Date(date),
                                        youtubeUrl: ytUrl,
                                        cricheroesUrl: chUrl
                                    });
                                    setEditingMatchInfo(null);
                                }}
                            >
                                <Save className="w-4 h-4 mr-2" /> Save Details
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}

function TabButton({ active, onClick, icon: Icon, label }: { active: boolean, onClick: () => void, icon: any, label: string }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                'flex items-center gap-2 px-4 md:px-6 py-2.5 rounded-lg transition-all duration-300 font-bold uppercase text-[10px] md:text-[11px] tracking-wider relative overflow-hidden group whitespace-nowrap',
                active
                    ? 'bg-primary text-white shadow-xl glow-green'
                    : 'text-white/40 hover:text-white/90'
            )}
        >
            <Icon className={cn("w-3.5 h-3.5 shrink-0", active ? "text-white" : "text-primary/60")} />
            <span>{label}</span>
            {active && (
                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-white/20" />
            )}
        </button>
    );
}

function StatCard({ label, value, icon: Icon, color }: { label: string, value: number | string, icon: any, color: string }) {
    return (
        <Card className="glass-card border-white/10 shadow-xl overflow-hidden group hover:border-primary/20 transition-all duration-500">
            <CardContent className="p-6">
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">{label}</p>
                        <p className="text-3xl font-black tracking-tighter text-white">{value}</p>
                    </div>
                    <div className={cn("p-3 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-500", color)}>
                        <Icon className="w-6 h-6" />
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </CardContent>
        </Card>
    );
}
