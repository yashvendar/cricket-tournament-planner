'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Trophy, Users, Edit, Trash2, ExternalLink } from 'lucide-react';
import type { Team } from '@/lib/types';

interface TeamCardProps {
    team: Team;
    onViewRoster?: () => void;
    onEdit?: () => void;
    onDelete?: () => void;
}

export function TeamCard({ team, onViewRoster, onEdit, onDelete }: TeamCardProps) {
    return (
        <Card className="hover:shadow-lg transition-all duration-300 score-card-shadow overflow-hidden">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <Trophy className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                            <CardTitle
                                className="text-xl cursor-pointer hover:text-primary transition-colors flex items-center gap-2 group/title"
                                onClick={onViewRoster}
                            >
                                {team.name}
                                <ExternalLink className="w-3 h-3 opacity-0 group-hover/title:opacity-100 transition-opacity" />
                            </CardTitle>
                            <Badge variant="outline" className="mt-1">
                                {team.group}
                            </Badge>
                        </div>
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
            <CardContent>
                <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                        <div className="text-2xl font-bold text-primary">{team.matchesPlayed}</div>
                        <div className="text-xs text-muted-foreground">Played</div>
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-green-600">{team.wins}</div>
                        <div className="text-xs text-muted-foreground">Won</div>
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-red-600">{team.losses}</div>
                        <div className="text-xs text-muted-foreground">Lost</div>
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-primary">{team.points}</div>
                        <div className="text-xs text-muted-foreground">Points</div>
                    </div>
                </div>
                <div className="mt-4 pt-4 border-t">
                    <button
                        onClick={onViewRoster}
                        className="flex items-center justify-between w-full group/roster"
                    >
                        <div className="flex items-center gap-2 text-sm text-muted-foreground group-hover/roster:text-primary transition-colors">
                            <Users className="w-4 h-4" />
                            <span>{team.players.length} Players</span>
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary/0 group-hover/roster:text-primary transition-all">
                            View Roster
                        </span>
                    </button>
                </div>
            </CardContent>
        </Card>
    );
}
