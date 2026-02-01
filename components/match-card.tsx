'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Youtube, ExternalLink, Edit, Trash2, Trophy } from 'lucide-react';
import type { Match } from '@/lib/types';
import { formatDate, getYouTubeVideoId } from '@/lib/utils';

interface MatchCardProps {
    match: Match;
    onEdit?: () => void;
    onDelete?: () => void;
}

export function MatchCard({ match, onEdit, onDelete }: MatchCardProps) {
    const statusColors = {
        scheduled: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
        live: 'bg-green-500/10 text-green-600 border-green-500/20 animate-pulse',
        completed: 'bg-gray-500/10 text-gray-600 border-gray-500/20',
    };

    return (
        <Card className="hover:shadow-lg transition-all duration-300 score-card-shadow">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-primary/20 text-primary border-primary/30 font-black text-[10px]">
                                M#{match.matchNumber}
                            </Badge>
                            <Badge className={statusColors[match.status]}>
                                {match.status.toUpperCase()}
                            </Badge>
                            {match.status === 'live' && (
                                <span className="flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                            )}
                        </div>
                        <CardTitle className="text-lg">
                            {match.team1.name} vs {match.team2.name}
                        </CardTitle>
                    </div>
                    <div className="flex gap-2">
                        {onEdit && (
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={onEdit}
                                className="h-8 w-8"
                            >
                                <Edit className="w-4 h-4" />
                            </Button>
                        )}
                        {onDelete && (
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={onDelete}
                                className="h-8 w-8 text-destructive hover:text-destructive"
                            >
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        )}
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(match.date)}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{match.venue}</span>
                </div>

                {match.result && (
                    <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/20">
                        <div className="text-sm font-semibold text-primary mb-1">
                            {match.result.winner.name} won by {match.result.margin}
                        </div>
                        <div className="text-xs text-muted-foreground">
                            {match.team1.name}: {match.result.team1Score} | {match.team2.name}:{' '}
                            {match.result.team2Score}
                        </div>
                    </div>
                )}

                <div className="flex gap-2 pt-3 border-t">
                    {match.youtubeUrl && (
                        <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                            onClick={() => window.open(match.youtubeUrl || '', '_blank')}
                        >
                            <Youtube className="w-4 h-4 mr-2 text-red-600" />
                            {match.status === 'live' ? 'Watch Live' : 'Watch'}
                        </Button>
                    )}
                    {match.cricheroesUrl && (
                        <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 text-emerald-500"
                            onClick={() => window.open(match.cricheroesUrl || '', '_blank')}
                        >
                            <Trophy className="w-4 h-4 mr-2" />
                            Cricheroes
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
