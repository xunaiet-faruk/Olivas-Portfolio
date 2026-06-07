'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    // Track current hash for active link highlighting
    const [currentHash, setCurrentHash] = useState('');

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen]);

    // Listen for hash changes to update active link
    useEffect(() => {
        if (typeof window === 'undefined') return;
        setCurrentHash(window.location.hash || '');
        const onHashChange = () => setCurrentHash(window.location.hash || '');
        window.addEventListener('hashchange', onHashChange);
        return () => window.removeEventListener('hashchange', onHashChange);
    }, []);

    const handleScroll = (e, path) => {
        if (e && e.preventDefault) e.preventDefault();
        const id = path.replace('#', '');
        const el = document.getElementById(id) || document.querySelector(`[name="${id}"]`);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            // update URL hash without causing jump
            if (history && history.pushState) {
                history.pushState(null, '', path);
            } else {
                window.location.hash = id;
            }
            setCurrentHash(path);
        } else {
            // fallback to navigation
            window.location.href = path;
        }
        setIsMobileMenuOpen(false);
    };

    const navItems = [
        { name: 'Home', path: '#home' },
        { name: 'About', path: '#about' },
        { name: 'Education', path: '#education' },
        { name: 'Services', path: '#services' },
        { name: 'Projects', path: '#projects' },
        { name: 'Contact', path: '#contact' }
    ];

    return (
        <>
            {/* 100% Transparent Navbar without bg, shadow or border */}
            <nav className="sticky  top-0 z-50 bg-transparent">
                <div className="container mx-auto px-4 sm:px-6 lg:px-16">
                    <div className="flex justify-between items-center h-16 md:h-20">

                        {/* New Minimalist Logo: Olivias */}
                        <div className="flex-shrink-0">
                            <Link href="/" className="flex items-center gap-2 group select-none">
                                <div className="font-mono flex items-center tracking-wider text-sm md:text-base font-black text-white">
                                    O<span className="text-cyan-400 group-hover:translate-x-0.5 transition-transform duration-300">L</span>IVIAS
                                    <span className="text-cyan-400 font-sans ml-0.5 group-hover:animate-pulse">.</span>
                                </div>
                            </Link>
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden  md:flex md:items-center md:space-x-8">
                            {navItems.map((item) => {
                                const isActive = currentHash === item.path;
                                return (
                                    <Link
                                        key={item.path}
                                        href={item.path}
                                        onClick={(e) => handleScroll(e, item.path)}
                                        className={`
                                            relative px-1 py-2 text-xs font-mono uppercase tracking-widest transition-all duration-300
                                            ${isActive
                                                ? 'text-cyan-400'
                                                : 'text-gray-400 hover:text-white'
                                            }
                                        `}
                                    >
                                        {item.name}
                                        {/* Dynamic Active Line with theme color */}
                                        {isActive && (
                                            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-500 via-cyan-400 to-cyan-500 rounded-full animate-slideIn shadow-[0_0_8px_rgba(6,182,212,0.5)]" />
                                        )}
                                    </Link>
                                );
                            })}
                        </div>

                        {/* Mobile menu button */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="inline-flex items-center justify-center p-2 rounded-lg text-gray-300 hover:text-white focus:outline-none transition-all duration-200"
                                aria-label="Toggle menu"
                            >
                                <div className="w-6 h-5 flex flex-col justify-between relative">
                                    <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2 text-cyan-400' : ''}`} />
                                    <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
                                    <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2 text-cyan-400' : ''}`} />
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div
                className={`
                    fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-40 transition-all duration-300 md:hidden
                    ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}
                `}
                onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Mobile Menu Panel */}
            <div
                className={`
                    fixed top-0 right-0 h-full w-64 bg-slate-950/95 border-l border-white/5 shadow-2xl z-50 
                    transform transition-transform duration-300 ease-out md:hidden
                    ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
                `}
            >
                <div className="flex flex-col pt-24 pb-6 px-6 space-y-3">
                    {navItems.map((item) => {
                        const isActive = currentHash === item.path;
                        return (
                            <Link
                                key={item.path}
                                href={item.path}
                                onClick={(e) => handleScroll(e, item.path)}
                                className={`
                                    px-4 py-3 text-xs font-mono uppercase tracking-widest rounded-xl transition-all duration-200
                                    ${isActive
                                        ? 'text-cyan-400 border-l border-cyan-500 bg-cyan-950/20 font-bold'
                                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }
                                `}
                            >
                                {item.name}
                            </Link>
                        );
                    })}
                </div>
            </div>

            {/* Custom animation styles */}
            <style jsx global>{`
                @keyframes slideIn {
                    from {
                        transform: scaleX(0);
                        opacity: 0;
                    }
                    to {
                        transform: scaleX(1);
                        opacity: 1;
                    }
                }
                .animate-slideIn {
                    transform-origin: left;
                    animation: slideIn 0.25s cubic-bezier(0.4, 0, 0.2, 1) forwards;
                }
            `}</style>
        </>
    );
};

export default Navbar;