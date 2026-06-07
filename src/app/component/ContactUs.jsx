"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaPaperPlane, FaTerminal, FaCodeBranch } from 'react-icons/fa';

export default function ContactSection() {
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formState);
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden bg-transparent text-white border-b border-white/5">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-6xl">
                
                {/* Heading Component */}
                <div className="text-center mb-16">
                    <h2 className="text-2xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-400 via-gray-200 to-gray-500 bg-clip-text text-transparent">
                        Connect with me
                    </h2>
                    <div className="h-[2px] w-16 bg-gradient-to-r from-transparent via-cyan-500 to-transparent mx-auto mt-4" />
                </div>

                {/* Grid Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    
                    {/* Left: Asymmetrical Tech Frame & Layered Image (5 Columns) */}
                    <div className="lg:col-span-5 py-4 relative flex items-center justify-center min-h-[450px] lg:min-h-full">
                        
                        {/* Background Decorative Matrix Grid (Pure CSS/SVG Line) */}
                        <div className="absolute  inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] rounded-2xl border border-white/5 pointer-events-none" />
                        
                      

                        {/* Layer 2: Interactive 3D-like Card */}
                        <motion.div 
                            whileHover={{ y: -6, rotate: -1 }}
                            transition={{ type: "spring", stiffness: 200, damping: 20 }}
                            className="relative w-[280px] h-[400px] md:w-[320px] md:h-[440px] rounded-2xl bg-gradient-to-b from-slate-900/10 to-slate-950/40 border border-white/10 backdrop-blur-sm p-4 flex flex-col justify-between shadow-2xl group overflow-hidden"
                        >
                            {/* Inner Glowing Line Accent */}
                            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent group-hover:via-cyan-400 transition-all duration-500" />

                            {/* Top Details inside Card */}
                            <div className="flex justify-between items-start font-mono z-20">
                                <span className="text-[9px] uppercase bg-cyan-950/40 text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/10">Active pipeline</span>
                                <FaCodeBranch className="text-gray-600 text-xs" />
                            </div>

                            {/* Core Image Layer: Cutout style with custom bounding box */}
                            <div className="absolute inset-x-4 bottom-16 top-12 overflow-hidden rounded-xl bg-slate-950/20 border border-white/5 group-hover:border-cyan-500/20 transition-colors duration-500">
                                <img 
                                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" 
                                    alt="Xunaiet" 
                                    className="w-full h-full object-cover object-top scale-105 group-hover:scale-100 transition-transform duration-700 ease-out filter grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-95"
                                />
                                {/* Overlay scanlines for cyber effect */}
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                            </div>

                            {/* Bottom Identity Block inside Card */}
                            <div className="z-20 border-t border-white/5 pt-3 font-mono flex items-center justify-between">
                                <div>
                                    <h4 className="text-xs font-bold text-white tracking-wide">XUNAIET</h4>
                                    <p className="text-[9px] text-gray-500 mt-0.5">Content Engineering</p>
                                </div>
                                <span className="text-[10px] text-cyan-400 font-bold">[ 01 ]</span>
                            </div>
                        </motion.div>
                        
                      
                    </div>

                    {/* Right: Premium Solid Input Panel (7 Columns) */}
                    <div className="lg:col-span-7 flex flex-col justify-between bg-transparent rounded-2xl border border-white/5 p-8 relative group hover:border-white/10 transition-colors duration-500">
                        <div className="absolute top-3 right-3 flex gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/30"></span>
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500/20"></span>
                        </div>

                        <div>
                            <div className="flex items-center gap-2 text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-6">
                                <FaTerminal className="text-cyan-400 text-[8px]" /> Transmission Terminal
                            </div>

                            {/* Forms with Solid Visible Fields */}
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block">Your Name</label>
                                        <input 
                                            type="text" 
                                            required
                                            placeholder="John Doe"
                                            className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-[11px] font-mono text-white placeholder-gray-700 focus:outline-none focus:border-cyan-500/60 focus:bg-slate-900/90 transition-all duration-200"
                                            onChange={(e) => setFormState({...formState, name: e.target.value})}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block">Email Address</label>
                                        <input 
                                            type="email" 
                                            required
                                            placeholder="name@domain.com"
                                            className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-[11px] font-mono text-white placeholder-gray-700 focus:outline-none focus:border-cyan-500/60 focus:bg-slate-900/90 transition-all duration-200"
                                            onChange={(e) => setFormState({...formState, email: e.target.value})}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block">Project Brief / Message</label>
                                    <textarea 
                                        rows="4"
                                        required
                                        placeholder="Describe your operational pipeline or project scope..."
                                        className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-[11px] font-mono text-white placeholder-gray-700 focus:outline-none focus:border-cyan-500/60 focus:bg-slate-900/90 transition-all duration-200 resize-none"
                                        onChange={(e) => setFormState({...formState, message: e.target.value})}
                                    />
                                </div>

                                <div className="pt-2">
                                    <motion.button 
                                        type="submit" 
                                        whileHover={{ scale: 1.01 }}
                                        whileTap={{ scale: 0.99 }}
                                        className="w-full sm:w-auto px-6 py-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30 hover:border-cyan-400 text-cyan-400 hover:text-cyan-300 font-mono text-[10px] uppercase tracking-widest flex items-center justify-center gap-2.5 transition-all duration-300 group/btn"
                                    >
                                        Send message 
                                        <FaPaperPlane className="text-[8px] transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                                    </motion.button>
                                </div>
                            </form>
                        </div>

                        {/* Bottom Info Bar inside the panel */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 mt-6 border-t border-white/5 font-mono text-[10px] text-gray-500">
                            <a href="mailto:xunaiet.studio@example.com" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
                                <FaEnvelope className="text-[9px]" /> xunaiet.studio@example.com
                            </a>
                            <a href="tel:+8801234567890" className="flex items-center gap-2 hover:text-cyan-400 transition-colors sm:justify-end">
                                <FaPhoneAlt className="text-[9px]" /> +880 1234-567890
                            </a>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}