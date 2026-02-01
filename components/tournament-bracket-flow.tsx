'use client';

import { useCallback, useMemo } from 'react';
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
import { formatTimeRange } from '@/lib/utils';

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

    const matchIdNum = match.id.split('-').pop();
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
}

export function TournamentBracketFlow({ matches }: TournamentBracketFlowProps) {
    // Organize matches by round - only up to Round of 10
    const r40Matches = matches.filter(m => m.id.includes('r40')).slice(0, 20);
    const r20Matches = matches.filter(m => m.id.includes('r20')).slice(0, 10);
    const r10Matches = matches.filter(m => m.id.includes('r10')).slice(0, 5);

    const { nodes: initialNodes, edges: initialEdges } = useMemo(() => {
        const nodes: Node[] = [];
        const edges: Edge[] = [];

        const verticalSpacing = 280;
        const horizontalSpacing = 400;

        // Round of 40 nodes
        r40Matches.forEach((match, idx) => {
            nodes.push({
                id: match.id,
                type: 'matchNode',
                position: { x: 0, y: idx * verticalSpacing },
                data: { match, roundName: 'Round of 40' },
                sourcePosition: Position.Right,
                targetPosition: Position.Left,
            });

            // Connect to Round of 20
            const r20Index = Math.floor(idx / 2);
            if (r20Matches[r20Index]) {
                edges.push({
                    id: `${match.id}-to-${r20Matches[r20Index].id}`,
                    source: match.id,
                    target: r20Matches[r20Index].id,
                    type: 'smoothstep',
                    animated: match.status === 'live',
                    style: { stroke: 'hsl(203 100% 35%)', strokeWidth: 2 },
                });
            }
        });

        // Round of 20 nodes
        r20Matches.forEach((match, idx) => {
            nodes.push({
                id: match.id,
                type: 'matchNode',
                position: { x: horizontalSpacing, y: idx * verticalSpacing * 2 + verticalSpacing / 2 },
                data: { match, roundName: 'Round of 20' },
                sourcePosition: Position.Right,
                targetPosition: Position.Left,
            });

            // Connect to Round of 10
            const r10Index = Math.floor(idx / 2);
            if (r10Matches[r10Index]) {
                edges.push({
                    id: `${match.id}-to-${r10Matches[r10Index].id}`,
                    source: match.id,
                    target: r10Matches[r10Index].id,
                    type: 'smoothstep',
                    animated: match.status === 'live',
                    style: { stroke: 'hsl(203 100% 35%)', strokeWidth: 2 },
                });
            }
        });

        // Round of 10 nodes
        r10Matches.forEach((match, idx) => {
            nodes.push({
                id: match.id,
                type: 'matchNode',
                position: { x: horizontalSpacing * 2, y: idx * verticalSpacing * 4 + verticalSpacing * 1.5 },
                data: { match, roundName: 'Round of 10' },
                sourcePosition: Position.Right,
                targetPosition: Position.Left,
            });
        });

        return { nodes, edges };
    }, [r40Matches, r20Matches, r10Matches]);

    const [nodes, , onNodesChange] = useNodesState(initialNodes);
    const [edges, , onEdgesChange] = useEdgesState(initialEdges);

    // Calculate dynamic height based on number of matches with new spacing
    const dynamicHeight = Math.max(800, r40Matches.length * 280 + 300);

    return (
        <div className="w-full rounded-lg border border-white/10 bg-background/50 overflow-x-auto overflow-y-hidden" style={{ height: `${dynamicHeight}px` }}>
            <div style={{ width: '1200px', height: '100%' }}>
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
                    minZoom={1}
                    maxZoom={1}
                    zoomOnScroll={false}
                    zoomOnPinch={false}
                    zoomOnDoubleClick={false}
                    panOnDrag={false}
                    panOnScroll={false}
                    nodesDraggable={false}
                    nodesConnectable={false}
                    elementsSelectable={false}
                    preventScrolling={false}
                    defaultViewport={{ x: 50, y: 50, zoom: 1 }}
                >
                    <Background color="#0066B3" gap={16} />
                    <Controls
                        className="bg-card border-white/10"
                        showZoom={false}
                        showFitView={true}
                        showInteractive={false}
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
