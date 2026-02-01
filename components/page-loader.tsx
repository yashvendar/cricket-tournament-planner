import { Trophy } from 'lucide-react';

export function PageLoader() {
    return (
        <div className="flex h-[60vh] w-full flex-col items-center justify-center gap-6">
            <div className="relative flex items-center justify-center">
                {/* Outer Ring */}
                <div className="h-24 w-24 animate-spin rounded-full border-4 border-white/5 border-t-primary shadow-[0_0_15px_rgba(3,105,161,0.5)]" />

                {/* Inner Ring */}
                <div className="absolute h-16 w-16 animate-spin rounded-full border-4 border-white/5 border-b-emerald-500 hover:border-b-accent animation-delay-150" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />

                {/* Icon in center */}
                <Trophy className="absolute h-8 w-8 text-white/80 animate-pulse drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
            </div>

            <div className="flex flex-col items-center gap-1">
                <p className="text-sm font-black uppercase tracking-[0.2em] text-white/60 animate-pulse">
                    Loading Resources
                </p>
                <div className="h-1 w-24 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary via-emerald-500 to-primary w-full animate-shimmer" style={{ backgroundSize: '200% 100%' }} />
                </div>
            </div>
        </div>
    );
}
