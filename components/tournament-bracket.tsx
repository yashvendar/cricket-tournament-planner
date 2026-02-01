'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy } from 'lucide-react';
import type { Match } from '@/lib/types';

interface BracketMatchProps {
    match: Match | null;
}

function BracketMatch({ match }: BracketMatchProps) {
    if (!match) {
        return (
            <div className="w-56 h-20 border border-dashed border-muted-foreground/30 rounded-lg flex items-center justify-center bg-muted/5">
                <span className="text-xs text-muted-foreground">TBD</span>
            </div>
        );
    }

    const isCompleted = match.status === 'completed';
    const team1Won = match.result?.winner.id === match.team1.id;
    const team2Won = match.result?.winner.id === match.team2.id;

    return (
        <Card className="w-56 glass-card border-white/10 hover:border-primary/30 transition-all overflow-hidden">
            <CardContent className="p-0">
                {/* Team 1 */}
                <div className={`flex items-center justify-between p-2.5 border-b border-white/5 ${isCompleted && team1Won ? 'bg-primary/20' : 'bg-transparent'
                    }`}>
                    <span className="text-xs font-medium truncate flex-1">{match.team1.name}</span>
                    {match.result && (
                        <span className={`text-xs font-bold ml-2 ${team1Won ? 'text-primary' : 'text-muted-foreground'}`}>
                            {match.result.team1Score.split('/')[0]}
                        </span>
                    )}
                </div>

                {/* Team 2 */}
                <div className={`flex items-center justify-between p-2.5 ${isCompleted && team2Won ? 'bg-primary/20' : 'bg-transparent'
                    }`}>
                    <span className="text-xs font-medium truncate flex-1">{match.team2.name}</span>
                    {match.result && (
                        <span className={`text-xs font-bold ml-2 ${team2Won ? 'text-primary' : 'text-muted-foreground'}`}>
                            {match.result.team2Score.split('/')[0]}
                        </span>
                    )}
                </div>

                {/* Match Info */}
                <div className="px-2.5 py-1.5 bg-muted/10 border-t border-white/5 flex items-center justify-between">
                    <Badge variant={match.status === 'live' ? 'default' : 'outline'} className="text-[10px] px-1.5 py-0">
                        {match.status === 'completed' ? '✓' : match.status === 'live' ? 'LIVE' : new Date(match.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground">{match.venue}</span>
                </div>
            </CardContent>
        </Card>
    );
}

interface TournamentBracketProps {
    matches: Match[];
}

export function TournamentBracket({ matches }: TournamentBracketProps) {
    // Organize matches by round
    const r40Matches = matches.filter(m => m.id.includes('r40')).slice(0, 20);
    const r20Matches = matches.filter(m => m.id.includes('r20')).slice(0, 10);
    const r10Matches = matches.filter(m => m.id.includes('r10')).slice(0, 5);
    const semiMatches = matches.filter(m => m.id.includes('semi')).slice(0, 2);
    const finalMatch = matches.filter(m => m.id.includes('final')).slice(0, 1);

    return (
        <div className="w-full overflow-x-auto pb-8">
            <div className="min-w-max p-8">
                <div className="flex gap-16 items-center">

                    {/* Round of 40 */}
                    {r40Matches.length > 0 && (
                        <div className="flex flex-col gap-4">
                            <h3 className="text-center text-sm font-bold text-primary mb-2">Round of 40</h3>
                            <div className="flex flex-col gap-8">
                                {r40Matches.map((match, idx) => (
                                    <div key={match.id} className="relative">
                                        <BracketMatch match={match} />
                                        {/* Connector line to next round */}
                                        {idx % 2 === 0 && (
                                            <>
                                                <div className="absolute left-full top-1/2 w-8 h-px bg-primary/30" style={{ transform: 'translateY(-50%)' }} />
                                                {/* Vertical connector */}
                                                {idx < r40Matches.length - 1 && (
                                                    <div className="absolute left-full top-1/2 w-px bg-primary/30" style={{
                                                        height: '120px',
                                                        left: 'calc(100% + 32px)',
                                                        transform: 'translateY(-50%)'
                                                    }} />
                                                )}
                                            </>
                                        )}
                                        {idx % 2 === 1 && (
                                            <div className="absolute left-full top-1/2 w-8 h-px bg-primary/30" style={{ transform: 'translateY(-50%)' }} />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Round of 20 */}
                    {r20Matches.length > 0 && (
                        <div className="flex flex-col gap-4">
                            <h3 className="text-center text-sm font-bold text-primary mb-2">Round of 20</h3>
                            <div className="flex flex-col" style={{ gap: '120px' }}>
                                {r20Matches.map((match, idx) => (
                                    <div key={match.id} className="relative">
                                        <BracketMatch match={match} />
                                        {/* Connector line to next round */}
                                        {idx % 2 === 0 && (
                                            <>
                                                <div className="absolute left-full top-1/2 w-8 h-px bg-primary/30" style={{ transform: 'translateY(-50%)' }} />
                                                {/* Vertical connector */}
                                                {idx < r20Matches.length - 1 && (
                                                    <div className="absolute left-full top-1/2 w-px bg-primary/30" style={{
                                                        height: '280px',
                                                        left: 'calc(100% + 32px)',
                                                        transform: 'translateY(-50%)'
                                                    }} />
                                                )}
                                            </>
                                        )}
                                        {idx % 2 === 1 && (
                                            <div className="absolute left-full top-1/2 w-8 h-px bg-primary/30" style={{ transform: 'translateY(-50%)' }} />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Round of 10 */}
                    {r10Matches.length > 0 && (
                        <div className="flex flex-col gap-4">
                            <h3 className="text-center text-sm font-bold text-primary mb-2">Round of 10</h3>
                            <div className="flex flex-col" style={{ gap: '280px' }}>
                                {r10Matches.map((match, idx) => (
                                    <div key={match.id} className="relative">
                                        <BracketMatch match={match} />
                                        {/* Connector line to next round */}
                                        {idx % 2 === 0 && idx < 4 && (
                                            <>
                                                <div className="absolute left-full top-1/2 w-8 h-px bg-primary/30" style={{ transform: 'translateY(-50%)' }} />
                                                {/* Vertical connector */}
                                                {idx < 3 && (
                                                    <div className="absolute left-full top-1/2 w-px bg-primary/30" style={{
                                                        height: '600px',
                                                        left: 'calc(100% + 32px)',
                                                        transform: 'translateY(-50%)'
                                                    }} />
                                                )}
                                            </>
                                        )}
                                        {idx % 2 === 1 && idx < 4 && (
                                            <div className="absolute left-full top-1/2 w-8 h-px bg-primary/30" style={{ transform: 'translateY(-50%)' }} />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Semi Finals */}
                    {semiMatches.length > 0 && (
                        <div className="flex flex-col gap-4">
                            <h3 className="text-center text-sm font-bold text-primary mb-2">Semi Finals</h3>
                            <div className="flex flex-col" style={{ gap: '600px' }}>
                                {semiMatches.map((match, idx) => (
                                    <div key={match.id} className="relative">
                                        <BracketMatch match={match} />
                                        {/* Connector line to finals */}
                                        <div className="absolute left-full top-1/2 w-8 h-px bg-primary/30" style={{ transform: 'translateY(-50%)' }} />
                                        {/* Vertical connector */}
                                        {idx === 0 && (
                                            <div className="absolute left-full top-1/2 w-px bg-primary/30" style={{
                                                height: '600px',
                                                left: 'calc(100% + 32px)',
                                                transform: 'translateY(-50%)'
                                            }} />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Finals */}
                    {finalMatch.length > 0 && (
                        <div className="flex flex-col gap-4" style={{ marginTop: '300px' }}>
                            <div className="text-center mb-4">
                                <Trophy className="w-8 h-8 mx-auto text-primary mb-2" />
                                <h3 className="text-lg font-bold text-gradient">Finals</h3>
                            </div>
                            <BracketMatch match={finalMatch[0]} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
