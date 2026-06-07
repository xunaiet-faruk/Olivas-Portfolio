"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaYoutube, FaInstagram, FaTwitter, FaTerminal, FaCircle } from 'react-icons/fa';

export default function FooterSection() {
    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Projects', path: '/projects' },
        { name: 'Contact', path: '/contact' }
    ];

    return (
        <footer className="py-10 relative overflow-hidden bg-transparent text-white border-t border-white/5">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-6xl">
                
                {/* Main Compact Row */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/5">
                    
                    {/* Left: Brand Identity & Creator Name */}
                    <div className="max-w-xs">
                        <div className="flex items-center gap-2 mb-2">
                            <FaTerminal className="text-cyan-400 text-xs" />
                            <span className="font-mono font-bold tracking-tight text-xs uppercase">Xunaiet studio</span>
                        </div>
                        <p className="text-gray-500 text-[10px] leading-relaxed">
                            Engineering high-retention digital content and next-gen creator assets. Breaking algorithms through tactical design and strategic pacing.
                        </p>
                    </div>

                    {/* Center: Navigation links */}
                    <nav className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-wider text-gray-400">
                        {navLinks.map((link, idx) => (
                            <Link 
                                key={idx} 
                                href={link.path}
                                className="hover:text-cyan-400 transition-colors duration-200"
                            >
                                // {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Right: Studio Status & Social Connect */}
                    <div className="flex flex-col items-start md:items-end gap-2 font-mono">
                        <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-cyan-400/80 bg-cyan-950/20 px-2 py-0.5 rounded border border-cyan-500/10">
                            <FaCircle className="text-[6px] animate-pulse" /> Available for Q3 projects
                        </div>
                        <div className="flex gap-2.5 mt-1">
                            <a href="#" className="text-gray-500 hover:text-cyan-400 text-xs transition-colors"><FaYoutube /></a>
                            <a href="#" className="text-gray-500 hover:text-cyan-400 text-xs transition-colors"><FaInstagram /></a>
                            <a href="#" className="text-gray-500 hover:text-cyan-400 text-xs transition-colors"><FaTwitter /></a>
                        </div>
                    </div>

                </div>

                {/* Bottom Micro Meta Row */}
                <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[9px] text-gray-600">
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                        <span>[ Chittagong, BD ]</span>
                        <span>[ Creator: Xunaiet ]</span>
                        <span>[ Latency: 14ms ]</span>
                    </div>
                    <div>
                        © {new Date().getFullYear()} Xunaiet. All rights reserved.
                    </div>
                </div>

            </div>
        </footer>
    );
}