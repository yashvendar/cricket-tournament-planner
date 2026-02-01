'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Search, X, Trophy } from 'lucide-react';
import { useTournamentStore } from '@/lib/store';
import { TeamCard } from '@/components/team-card';
import type { Team } from '@/lib/types';

import { PageLoader } from '@/components/page-loader';

export default function TeamsPage() {
    const { teams, isLoading } = useTournamentStore();

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);

    if (isLoading) {
        return <PageLoader />;
    }

    const filteredTeams = teams.filter((team) =>
        team.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const selectedTeam = teams.find(t => t.id === selectedTeamId);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Teams</h1>
                    <p className="text-muted-foreground mt-1">
                        View all tournament teams
                    </p>
                </div>
            </div>

            {/* Search */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                    placeholder="Search teams..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                />
            </div>

            {/* Teams Grid */}
            {filteredTeams.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredTeams.map((team) => (
                        <TeamCard
                            key={team.id}
                            team={team}
                            onViewRoster={() => setSelectedTeamId(team.id)}
                        />
                    ))}
                </div>
            ) : (
                <Card className="p-12 text-center">
                    <p className="text-muted-foreground">
                        {searchQuery ? 'No teams found' : 'No teams registered yet'}
                    </p>
                </Card>
            )}

            {/* Roster Modal */}
            {selectedTeam && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
                    <Card className="w-full max-w-2xl glass-card border-primary/20 shadow-[0_0_50px_rgba(3,105,161,0.2)] animate-in zoom-in duration-300">
                        <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 pb-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full cricket-gradient flex items-center justify-center shadow-lg">
                                    <Trophy className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <CardTitle className="text-2xl font-black uppercase tracking-tight text-white">{selectedTeam.name}</CardTitle>
                                    <Badge variant="outline" className="mt-1 border-primary/30 text-primary">
                                        {selectedTeam.group} • {selectedTeam.players.length} Players
                                    </Badge>
                                </div>
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setSelectedTeamId(null)}
                                className="h-10 w-10 text-white/40 hover:text-white hover:bg-white/10 rounded-full"
                            >
                                <X className="w-6 h-6" />
                            </Button>
                        </CardHeader>
                        <CardContent className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {selectedTeam.players.length === 0 ? (
                                    <div className="col-span-2 py-20 text-center text-white/20 italic">
                                        No players assigned to this roster yet.
                                    </div>
                                ) : (
                                    selectedTeam.players.map((player) => (
                                        <div
                                            key={player.id}
                                            className="flex items-center gap-4 p-4 bg-white/[0.03] border border-white/5 rounded-2xl group hover:border-primary/20 hover:bg-white/[0.05] transition-all"
                                        >
                                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-black uppercase text-xs border border-primary/20 group-hover:scale-110 transition-transform">
                                                {player.name.substring(0, 2)}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-bold text-white/90 group-hover:text-primary transition-colors">{player.name}</span>
                                                <Badge variant="secondary" className="w-fit text-[9px] font-black uppercase tracking-widest mt-1 bg-white/5 text-white/40 group-hover:bg-primary/20 group-hover:text-primary transition-all">
                                                    {player.role}
                                                </Badge>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}
