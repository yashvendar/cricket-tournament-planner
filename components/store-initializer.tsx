'use client';

import { useRef } from 'react';
import { useTournamentStore } from '@/lib/store';
import { Team, Match, Stadium } from '@/lib/types';

interface StoreInitializerProps {
    teams: Team[];
    matches: Match[]; // Note: Dates might be stringified if coming from serializable props
    stadiums: Stadium[];
}

export default function StoreInitializer({ teams, matches, stadiums }: StoreInitializerProps) {
    const initialized = useRef(false);

    if (!initialized.current) {
        // Hydrate the store with initial data from the server
        // Convert any stringified dates back to Date objects if necessary
        const safeMatches = matches.map(m => ({
            ...m,
            date: new Date(m.date) // Ensure date is Date object
        }));

        useTournamentStore.setState({
            teams,
            matches: safeMatches,
            stadiums
        });

        // Distribute teams into groups immediately
        useTournamentStore.getState().hydrateGroups();
        useTournamentStore.getState().setLoading(false);

        initialized.current = true;
    }

    return null;
}
