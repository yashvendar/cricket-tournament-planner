'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Filter } from 'lucide-react';
import { useTournamentStore } from '@/lib/store';
import { MatchCard } from '@/components/match-card';
import type { Match } from '@/lib/types';

import { PageLoader } from '@/components/page-loader';

export default function MatchesPage() {
    const { matches, isLoading } = useTournamentStore();

    const [filterStatus, setFilterStatus] = useState<'all' | 'scheduled' | 'live' | 'completed'>('all');

    if (isLoading) {
        return <PageLoader />;
    }

    const filteredMatches = matches.filter((match) =>
        filterStatus === 'all' ? true : match.status === filterStatus
    );

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Matches</h1>
                    <p className="text-muted-foreground mt-1">
                        View tournament schedule and match results
                    </p>
                </div>
            </div>

            {/* Filter */}
            <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <div className="flex gap-2">
                    {(['all', 'scheduled', 'live', 'completed'] as const).map((status) => (
                        <Badge
                            key={status}
                            variant={filterStatus === status ? 'default' : 'outline'}
                            className="cursor-pointer"
                            onClick={() => setFilterStatus(status)}
                        >
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                        </Badge>
                    ))}
                </div>
            </div>

            {/* Matches Grid */}
            {filteredMatches.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredMatches.map((match) => (
                        <MatchCard
                            key={match.id}
                            match={match}
                        />
                    ))}
                </div>
            ) : (
                <Card className="p-12 text-center">
                    <p className="text-muted-foreground">
                        {filterStatus === 'all'
                            ? 'No matches scheduled yet'
                            : `No ${filterStatus} matches`}
                    </p>
                </Card>
            )}
        </div>
    );
}
