import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { getTeams, getMatches, getStadiums } from "./actions";
import StoreInitializer from "@/components/store-initializer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Cricket Tournament Planner",
    description: "Plan and manage cricket tournaments with ease",
};

import { Team, Match, Stadium } from "@/lib/types";

import { Suspense } from 'react';
import Loading from './loading';

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const teams = await getTeams();
    const matches = await getMatches();
    const stadiums = await getStadiums();

    return (
        <html lang="en" className="dark">
            <body className={inter.className}>
                <StoreInitializer
                    teams={teams as unknown as Team[]}
                    matches={matches as unknown as Match[]}
                    stadiums={stadiums as unknown as Stadium[]}
                />
                <div className="min-h-screen stadium-bg">
                    <Navigation />
                    <main className="container mx-auto px-4 py-8">
                        <Suspense fallback={<Loading />}>
                            {children}
                        </Suspense>
                    </main>
                </div>
            </body>
        </html>
    );
}
