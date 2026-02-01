'use client';

import { useCallback, useMemo, useEffect } from 'react';
import ReactFlow, {
    Node,
    Edge,
    Background,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    Position,
    Handle,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Clock } from 'lucide-react';
import type { Match } from '@/lib/types';
import { formatTimeRange, cn } from '@/lib/utils';

interface MatchNodeData {
    match: Match;
    roundName: string;
}

// Custom Match Node Component
function MatchNode({ data }: { data: MatchNodeData }) {
    const { match } = data;
    const isCompleted = match.status === 'completed';
    const isLive = match.status === 'live';
    const team1Won = match.result?.winner.id === match.team1.id;
    const team2Won = match.result?.winner.id === match.team2.id;

    const matchIdNum = match.matchNumber;
    const [datePart, timePart] = formatTimeRange(match.date).split('|');

    return (
        <div className="relative group">
            {/* Target Handle */}
            <Handle
                type="target"
                position={Position.Left}
                style={{
                    background: 'hsl(var(--primary))',
                    width: '6px',
                    height: '6px',
                    border: '1px solid hsl(var(--background))',
                    zIndex: 20,
                    marginLeft: '-3px'
                }}
            />

            <div className="w-56 bg-[#0B0D12] border border-white/10 rounded-sm shadow-2xl overflow-hidden transition-all duration-300 group-hover:border-primary/50">
                {/* Header: Match # and Date */}
                <div className="px-2.5 py-1.5 bg-white/[0.03] border-b border-white/5 flex items-center justify-between tracking-tighter">
                    <span className="text-[10px] font-black text-white/30 truncate">M#{matchIdNum}</span>
                    <span className="text-[10px] font-bold text-primary/80 uppercase whitespace-nowrap">{isLive ? 'LIVE' : datePart.trim()}</span>
                </div>

                {/* Team Info Section */}
                <div className="px-4 py-5 flex flex-col items-center justify-center min-h-[140px] text-center">
                    {/* Team 1 */}
                    <div className="w-full flex flex-col items-center">
                        <span className={`text-[15px] font-[1000] leading-[1.1] uppercase tracking-tight line-clamp-2 ${isCompleted && !team1Won ? 'text-white/20' : 'text-white'
                            }`}>
                            {match.team1.name}
                        </span>
                        {match.result && (
                            <span className={`text-[11px] font-black tabular-nums mt-1 ${team1Won ? 'text-primary' : 'text-white/20'}`}>
                                {match.result.team1Score}
                            </span>
                        )}
                    </div>

                    {/* Muted VS */}
                    <div className="my-2 flex items-center gap-3 w-full">
                        <div className="h-px flex-1 bg-white/5" />
                        <span className="text-[8px] font-black italic text-white/10 tracking-widest uppercase py-1">VS</span>
                        <div className="h-px flex-1 bg-white/5" />
                    </div>

                    {/* Team 2 */}
                    <div className="w-full flex flex-col items-center">
                        <span className={`text-[15px] font-[1000] leading-[1.1] uppercase tracking-tight line-clamp-2 ${isCompleted && !team2Won ? 'text-white/20' : 'text-white'
                            }`}>
                            {match.team2.name}
                        </span>
                        {match.result && (
                            <span className={`text-[11px] font-black tabular-nums mt-1 ${team2Won ? 'text-primary' : 'text-white/20'}`}>
                                {match.result.team2Score}
                            </span>
                        )}
                    </div>
                </div>

                {/* Footer: Result or Time */}
                {isCompleted && match.result ? (
                    <div className="px-3 py-2 bg-primary/10 border-t border-white/10 flex items-center justify-center gap-2">
                        <Trophy className="w-3 h-3 text-primary shrink-0" />
                        <span className="text-[9px] font-black text-primary uppercase tracking-tight text-center truncate">
                            {match.result.winner.name} BY {match.result.margin}
                        </span>
                    </div>
                ) : (
                    <div className="px-3 py-1.5 bg-black/40 border-t border-white/5 flex items-center justify-center">
                        <span className="text-[9px] font-bold text-white/20 uppercase tracking-widest">
                            {isLive ? 'Match In Progress' : timePart.trim()}
                        </span>
                    </div>
                )}
            </div>

            {/* Source Handle */}
            <Handle
                type="source"
                position={Position.Right}
                style={{
                    background: 'hsl(var(--primary))',
                    width: '6px',
                    height: '6px',
                    border: '1px solid hsl(var(--background))',
                    zIndex: 20,
                    marginRight: '-3px'
                }}
            />
        </div>
    );
}

const nodeTypes = {
    matchNode: MatchNode,
};

interface TournamentBracketFlowProps {
    matches: Match[];
    isWidget?: boolean;
}

export function TournamentBracketFlow({ matches, isWidget = false }: TournamentBracketFlowProps) {
    const sortedMatches = useMemo(() => [...matches].sort((a, b) => a.matchNumber - b.matchNumber), [matches]);

    const { nodes: initialNodes, edges: initialEdges, maxDepthCount } = useMemo(() => {
        const nodes: Node[] = [];
        const edges: Edge[] = [];

        const matchMap = new Map(sortedMatches.map(m => [m.id, m]));
        const depthMap = new Map<string, number>();

        // Memoized depth calculation
        const getDepth = (matchId: string): number => {
            if (depthMap.has(matchId)) return depthMap.get(matchId)!;

            const match = matchMap.get(matchId);
            if (!match) return 0;

            let d = 0;
            const s1 = match.team1SourceMatchId;
            const s2 = match.team2SourceMatchId;

            // Check explicit sources
            let hasExplicitHighDepth = false;
            if (s1 && matchMap.has(s1)) {
                d = Math.max(d, getDepth(s1) + 1);
                hasExplicitHighDepth = true;
            }
            if (s2 && matchMap.has(s2)) {
                d = Math.max(d, getDepth(s2) + 1);
                hasExplicitHighDepth = true;
            }

            // Heuristic fallbacks if no explicit linkage found
            if (!hasExplicitHighDepth) {
                if (match.matchNumber <= 20) d = 0;
                else if (match.matchNumber <= 30) d = 1;      // Round of 20 (10 matches)
                else if (match.matchNumber <= 35) d = 2;      // Round of 10 (5 matches)
                else if (match.matchNumber <= 37) d = 3;      // Semis? (2 matches typically)
                else d = 4;                                   // Final
            }

            depthMap.set(matchId, d);
            return d;
        };

        // Group matches by depth
        const rounds: Match[][] = [];
        sortedMatches.forEach(m => {
            const d = getDepth(m.id);
            if (!rounds[d]) rounds[d] = [];
            rounds[d].push(m);
        });

        const verticalSpacing = 280;
        const horizontalSpacing = 400;

        rounds.forEach((roundMatches, roundIdx) => {
            // Sort by matchNumber within round
            roundMatches.sort((a, b) => a.matchNumber - b.matchNumber);

            roundMatches.forEach((match, idx) => {
                // Layout Logic
                // Use a multiplier for vertical spacing to accommodate hierarchy
                // Rounds get sparser as they go deeper
                const roundSpacing = verticalSpacing * Math.pow(1.9, roundIdx);
                const y = idx * roundSpacing + (roundSpacing / 2); // Center offset

                nodes.push({
                    id: match.id,
                    type: 'matchNode',
                    position: { x: roundIdx * horizontalSpacing, y: y },
                    data: { match, roundName: `Round ${roundIdx + 1}` },
                    sourcePosition: Position.Right,
                    targetPosition: Position.Left,
                });

                // Generate Edges
                const sources: string[] = [];
                if (match.team1SourceMatchId) sources.push(match.team1SourceMatchId);
                if (match.team2SourceMatchId) sources.push(match.team2SourceMatchId);

                // Fallback Edges
                if (sources.length === 0 && roundIdx > 0 && rounds[roundIdx - 1]) {
                    const prevRound = rounds[roundIdx - 1];
                    // Logic: Match I in this round connects to Match 2*I and 2*I+1 in prev round
                    if (prevRound[idx * 2]) sources.push(prevRound[idx * 2].id);
                    if (prevRound[idx * 2 + 1]) sources.push(prevRound[idx * 2 + 1].id);
                }

                sources.forEach(sourceId => {
                    if (matchMap.has(sourceId)) {
                        edges.push({
                            id: `${sourceId}-to-${match.id}`,
                            source: sourceId,
                            target: match.id,
                            type: 'smoothstep',
                            animated: match.status === 'live',
                            style: { stroke: 'hsl(203 100% 35%)', strokeWidth: 2 },
                        });
                    }
                });
            });
        });

        // Return max depth count for height calc
        const maxDepthCount = rounds[0] ? rounds[0].length : 0;
        return { nodes, edges, maxDepthCount };
    }, [sortedMatches]);

    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

    useEffect(() => {
        setNodes(initialNodes);
        setEdges(initialEdges);
    }, [initialNodes, initialEdges, setNodes, setEdges]);

    // Calculate dynamic height based on number of matches with new spacing
    const dynamicHeight = Math.max(800, maxDepthCount * 280 + 300);

    return (
        <div
            className={cn(
                "w-full rounded-lg border border-white/10 bg-background/50",
                isWidget ? "h-full overflow-hidden" : "overflow-x-auto overflow-y-hidden"
            )}
            style={isWidget ? {} : { height: `${dynamicHeight}px` }}
        >
            <div style={{ width: '100%', height: '100%' }}>
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    nodeTypes={nodeTypes}
                    fitView
                    fitViewOptions={{
                        padding: 0.2,
                        includeHiddenNodes: false,
                    }}
                    minZoom={isWidget ? 0.1 : 1}
                    maxZoom={isWidget ? 4 : 1}
                    zoomOnScroll={isWidget}
                    zoomOnPinch={isWidget}
                    zoomOnDoubleClick={isWidget}
                    panOnDrag={isWidget}
                    nodesDraggable={isWidget}
                    nodesConnectable={false}
                    elementsSelectable={isWidget}
                >
                    <Background color="#0066B3" gap={16} />
                    <Controls
                        className="bg-card border-white/10"
                        showZoom={isWidget}
                        showFitView={true}
                        showInteractive={isWidget}
                    />
                    <MiniMap
                        className="bg-card border-white/10"
                        nodeColor="#0066B3"
                        maskColor="rgba(0, 0, 0, 0.6)"
                    />
                </ReactFlow>
            </div>
        </div>
    );
}
