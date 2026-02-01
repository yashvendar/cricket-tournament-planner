'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trophy, Users, Calendar, TrendingUp, Play, Database } from 'lucide-react';
import Link from 'next/link';
import { useTournamentStore } from '@/lib/store';
import { MatchCard } from '@/components/match-card';
import { generateSampleTeams, generateSampleMatches, generateKnockoutBracket } from '@/lib/sample-data';
import type { Team } from '@/lib/types';

import { PageLoader } from '@/components/page-loader';

export default function HomePage() {
    const { teams, matches, groups, isLoading } = useTournamentStore();

    if (isLoading) {
        return <PageLoader />;
    }

    const liveMatches = matches.filter((m) => m.status === 'live');
    const upcomingMatches = matches
        .filter((m) => m.status === 'scheduled')
        .sort((a, b) => {
            const dateA = new Date(a.date);
            const dateB = new Date(b.date);
            return dateA.getTime() - dateB.getTime();
        })
        .slice(0, 3);

    const stats = [
        {
            title: 'Total Teams',
            value: teams.length,
            icon: Users,
            color: 'text-blue-600',
            bgColor: 'bg-blue-500/10',
        },
        {
            title: 'Total Matches',
            value: matches.length,
            icon: Calendar,
            color: 'text-green-600',
            bgColor: 'bg-green-500/10',
        },
        {
            title: 'Live Matches',
            value: liveMatches.length,
            icon: Play,
            color: 'text-red-600',
            bgColor: 'bg-red-500/10',
        },
        {
            title: 'Completed',
            value: matches.filter((m) => m.status === 'completed').length,
            icon: Trophy,
            color: 'text-yellow-600',
            bgColor: 'bg-yellow-500/10',
        },
    ];

    return (
        <div className="space-y-8">
            {/* Hero Section */}
            <div className="relative overflow-hidden rounded-2xl cricket-gradient p-12 text-white shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent"></div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                        <Trophy className="w-12 h-12" />
                        <h1 className="text-5xl font-bold">Cricket Tournament Planner</h1>
                    </div>
                    <p className="text-blue-100 text-lg mb-8 max-w-2xl">
                        Explore the current tournament standings, live matches, and upcoming fixtures
                    </p>
                    <div className="flex gap-4 flex-wrap">
                        <Link href="/teams">
                            <Button size="lg" variant="secondary" className="shadow-xl hover:scale-105 transition-transform">
                                <Users className="mr-2 h-5 w-5" />
                                View Teams
                            </Button>
                        </Link>
                        <Link href="/matches">
                            <Button size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20 shadow-xl hover:scale-105 transition-transform">
                                <Calendar className="mr-2 h-5 w-5" />
                                View Schedule
                            </Button>
                        </Link>
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -ml-32 -mb-32 blur-3xl" />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.title} className="glass-card hover:scale-105 transition-all duration-300 border-white/10">
                            <CardContent className="pt-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-muted-foreground font-medium">{stat.title}</p>
                                        <p className="text-4xl font-bold mt-2 text-gradient">{stat.value}</p>
                                    </div>
                                    <div className={`w-14 h-14 rounded-xl ${stat.bgColor} flex items-center justify-center shadow-lg`}>
                                        <Icon className={`w-7 h-7 ${stat.color}`} />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Live Matches */}
            {liveMatches.length > 0 && (
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                            <Play className="w-6 h-6 text-red-600" />
                            Live Matches
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {liveMatches.map((match) => (
                            <MatchCard key={match.id} match={match} />
                        ))}
                    </div>
                </div>
            )}

            {/* Upcoming Matches */}
            {upcomingMatches.length > 0 && (
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                            <TrendingUp className="w-6 h-6 text-primary" />
                            Upcoming Matches
                        </h2>
                        <Link href="/matches">
                            <Button variant="outline">View All</Button>
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {upcomingMatches.map((match) => (
                            <MatchCard key={match.id} match={match} />
                        ))}
                    </div>
                </div>
            )}

            {/* Empty State */}
            {teams.length === 0 && (
                <Card className="p-12 text-center">
                    <Trophy className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-xl font-semibold mb-2">No Teams Yet</h3>
                    <p className="text-muted-foreground mb-6">
                        The tournament has not started yet. Please check back later.
                    </p>
                </Card>
            )}
        </div>
    );
}
