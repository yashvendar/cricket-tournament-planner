'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Trophy, Users, Calendar, LayoutGrid, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navItems = [
    { href: '/', label: 'Dashboard', icon: LayoutGrid },
    { href: '/teams', label: 'Teams', icon: Users },
    { href: '/matches', label: 'Matches', icon: Calendar },
    { href: '/groups', label: 'Groups', icon: Trophy },
    { href: '/bracket', label: 'Bracket', icon: Trophy },
    { href: '/admin', label: 'Admin', icon: Users },
];

export function Navigation() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <>
            <nav className="border-b border-white/10 bg-[#0F1117] sticky top-0 z-[1000]">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        <Link href="/" className="flex items-center gap-3 group relative z-[1001]" onClick={() => setIsMenuOpen(false)}>
                            <div className="w-9 h-9 md:w-10 md:h-10 rounded-full cricket-gradient flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                <Trophy className="w-5 h-5 md:w-6 md:h-6 text-white" />
                            </div>
                            <span className="font-extrabold text-lg md:text-xl tracking-tight text-white">
                                CRICKET <span className="text-primary">PLANNER</span>
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-1">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={cn(
                                            'flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 font-semibold text-sm tracking-wide',
                                            isActive
                                                ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                                                : 'text-white/60 hover:text-white hover:bg-white/5'
                                        )}
                                    >
                                        <Icon className="w-4 h-4" />
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}
                        </div>

                        {/* Hamburger Button */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="md:hidden text-white hover:bg-white/10"
                            onClick={toggleMenu}
                        >
                            <Menu className="w-6 h-6" />
                        </Button>
                    </div>
                </div>
            </nav>

            {/* Solid Mobile Menu Overlay */}
            <div
                className={cn(
                    'md:hidden fixed inset-0 bg-[#0F1117] transition-all duration-300 ease-in-out z-[5000]',
                    isMenuOpen ? 'opacity-100 visible translate-x-0' : 'opacity-0 invisible translate-x-full'
                )}
            >
                {/* Header for Mobile Menu */}
                <div className="flex items-center justify-between h-16 px-4 border-b border-white/5">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full cricket-gradient flex items-center justify-center">
                            <Trophy className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-black text-sm tracking-widest text-white uppercase">Menu</span>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="text-white hover:bg-white/10 bg-white/5 h-10 w-10 rounded-xl"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        <X className="w-6 h-6" />
                    </Button>
                </div>

                <div className="flex flex-col h-[calc(100%-64px)] p-6 overflow-y-auto">
                    <div className="space-y-2">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={cn(
                                        'flex items-center gap-4 w-full p-3 rounded-xl transition-all duration-200 border',
                                        isActive
                                            ? 'bg-primary text-primary-foreground border-primary/20 shadow-xl shadow-primary/10'
                                            : 'bg-white/[0.02] text-white/50 border-white/5 hover:text-white hover:bg-white/5 hover:border-white/10'
                                    )}
                                >
                                    <div className={cn(
                                        "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                                        isActive ? "bg-white/20 text-white" : "bg-white/5 text-primary"
                                    )}>
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <span className="text-lg font-bold uppercase tracking-tight">{item.label}</span>
                                </Link>
                            );
                        })}
                    </div>

                    <div className="mt-auto py-8 text-center">
                        <p className="text-white/10 text-xs font-bold uppercase tracking-[0.2em]">
                            Cricket Tournament Planner v1.0
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
