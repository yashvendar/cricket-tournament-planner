'use client';

import { TournamentBracketFlow } from '@/components/tournament-bracket-flow';
import { useTournamentStore } from '@/lib/store';
import { Card } from '@/components/ui/card';
import { Trophy } from 'lucide-react';

export default function BracketPage() {
    const { matches } = useTournamentStore();

    // Filter for knockout matches
    const knockoutMatches = matches.filter(m =>
        m.id.includes('knockout') ||
        m.id.includes('r40') ||
        m.id.includes('r20') ||
        m.id.includes('r10') ||
        m.id.includes('semi') ||
        m.id.includes('final')
    );

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-3">
                        <Trophy className="w-8 h-8 text-primary" />
                        Tournament Bracket
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Interactive knockout stage visualization - Pan, zoom, and explore the tournament tree
                    </p>
                </div>
            </div>

            {knockoutMatches.length > 0 ? (
                <TournamentBracketFlow matches={knockoutMatches} />
            ) : (
                <Card className="p-12 text-center glass-card">
                    <Trophy className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-xl font-semibold mb-2">No Knockout Matches Yet</h3>
                    <p className="text-muted-foreground">
                        Knockout matches will appear here once the group stage is complete
                    </p>
                </Card>
            )}
        </div>
    );
}
