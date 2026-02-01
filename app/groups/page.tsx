'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Trophy } from 'lucide-react';
import { useTournamentStore } from '@/lib/store';

import { PageLoader } from '@/components/page-loader';

export default function GroupsPage() {
    const { groups, isLoading } = useTournamentStore();

    if (isLoading) {
        return <PageLoader />;
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Groups</h1>
                <p className="text-muted-foreground mt-1">
                    View team standings by group
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {groups.map((group) => (
                    <Card key={group.name} className="hover:shadow-lg transition-shadow">
                        <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-2xl flex items-center gap-2">
                                    <Trophy className="w-6 h-6 text-primary" />
                                    {group.name}
                                </CardTitle>
                                <Badge variant="outline">{group.teams.length} Teams</Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {group.teams.length > 0 ? (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-12">#</TableHead>
                                            <TableHead>Team</TableHead>
                                            <TableHead className="text-center">P</TableHead>
                                            <TableHead className="text-center">W</TableHead>
                                            <TableHead className="text-center">L</TableHead>
                                            <TableHead className="text-center">Pts</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {group.teams
                                            .sort((a, b) => b.points - a.points)
                                            .map((team, index) => (
                                                <TableRow key={team.id}>
                                                    <TableCell className="font-medium">
                                                        {index + 1}
                                                    </TableCell>
                                                    <TableCell className="font-semibold">
                                                        {team.name}
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        {team.matchesPlayed}
                                                    </TableCell>
                                                    <TableCell className="text-center text-green-600">
                                                        {team.wins}
                                                    </TableCell>
                                                    <TableCell className="text-center text-red-600">
                                                        {team.losses}
                                                    </TableCell>
                                                    <TableCell className="text-center font-bold text-primary">
                                                        {team.points}
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                    </TableBody>
                                </Table>
                            ) : (
                                <div className="text-center py-8 text-muted-foreground">
                                    No teams in this group yet
                                </div>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Legend */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Legend</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                            <span className="font-semibold">P:</span> Matches Played
                        </div>
                        <div>
                            <span className="font-semibold">W:</span> Matches Won
                        </div>
                        <div>
                            <span className="font-semibold">L:</span> Matches Lost
                        </div>
                        <div>
                            <span className="font-semibold">Pts:</span> Points
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
