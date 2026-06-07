"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { FaPenNib, FaVideo, FaChartLine, FaSlidersH } from 'react-icons/fa';

export default function CreatorSkillsSection() {
    const skillsData = [
        {
            id: 1,
            title: "Retention Scripting & Hooks",
            desc: "Writing psychology-driven intros and structural pacing that holds viewer attention past the critical first 3 seconds.",
            metric: "Audience Retention",
            value: "+45%"
        },
        {
            id: 2,
            title: "High-Pacing Video Editing",
            desc: "Advanced visual storytelling using dynamic zooms, sound design mapping, text popups, and seamless B-roll transitions.",
            metric: "Avg. Watch Time",
            value: "4.2m"
        },
        {
            id: 3,
            title: "Algorithm Mastery & SEO",
            desc: "Thumbnail psychology design, high-CTR titles framing, and metadata optimization across YouTube and Instagram Reels ecosystems.",
            metric: "CTR Average",
            value: "11.4%"
        },
        {
            id: 4,
            title: "Automation Workflows",
            desc: "Setting up AI pipelines, cloud multi-rendering engines, and template systems to upscale daily short-form content delivery.",
            metric: "Content Volume",
            value: "3x Faster"
        }
    ];

    return (
        <section id="services" className="py-24 relative overflow-hidden  text-white border-b border-white/5">
            {/* Ambient Cyan & Blue Glowing Shadows */}
            <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Clean Centered Header */}
                <div className="text-center mb-20">
                    <h2 className="text-2xl md:text-4xl font-bold tracking-tight   bg-gradient-to-r from-gray-400 via-gray-200 to-gray-500 bg-clip-text text-transparent">
                         Creator Capabilities
                    </h2>
                    <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-cyan-500 to-transparent mx-auto mt-4" />
                </div>

                {/* Asymmetric Layout Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch max-w-6xl mx-auto">
                    
                    {/* Left Frame: User Pic + Big Stat Display */}
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        whileHover={{ scale: 1.02 }}
                        className="lg:col-span-4 rounded-3xl bg-slate-900/20 border border-white/5 p-8 flex flex-col justify-between relative overflow-hidden backdrop-blur-md group transition-all duration-300 hover:border-cyan-500/40"
                    >
                        {/* Corner Accent Lines (Normally Visible, Changes style on Hover) */}
                        <div className="absolute top-0 left-0 w-[1px] h-12 bg-cyan-500/40 group-hover:bg-cyan-400 group-hover:h-full transition-all duration-500" />
                        <div className="absolute top-0 left-0 w-12 h-[1px] bg-cyan-500/40 group-hover:w-full transition-all duration-500" />
                        
                        <div>
                            {/* User Profile Image Component */}
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10 p-0.5 bg-slate-950 group-hover:border-cyan-400 transition-colors duration-300">
                                    <img 
                                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" 
                                        alt="Creator Avatar" 
                                        className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-white tracking-wide">Content Strategist</h4>
                                    <span className="text-[10px] font-mono text-gray-500 block">@active_studio</span>
                                </div>
                            </div>

                            <h3 className="text-lg font-bold leading-tight tracking-wide group-hover:text-cyan-400 transition-colors duration-300">
                                Data-Driven Content Architecture
                            </h3>
                            <p className="text-gray-500 text-[11px] mt-3 leading-relaxed group-hover:text-gray-400 transition-colors duration-300">
                                Good content isn't luck. It's a calculated mix of click-through analytics and deep human pacing patterns.
                            </p>
                        </div>

                        <div className="mt-12 lg:mt-0">
                            <div className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">Total Impact</div>
                            <div className="text-5xl lg:text-6xl font-black tracking-tighter bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent mt-1">
                                10M+
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Frame: 4 Content Creator Pillars */}
                    <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                        {skillsData.map((skill, index) => {
                            const icons = [<FaPenNib />, <FaVideo />, <FaChartLine />, <FaSlidersH />];
                            
                            return (
                                <motion.div
                                    key={skill.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    whileHover={{ scale: 1.02 }}
                                    className="relative rounded-2xl border border-white/5 bg-slate-900/20 p-5 flex flex-col justify-between backdrop-blur-md transition-all duration-300 group overflow-hidden hover:border-cyan-500/40"
                                >
                                    {/* Corner Accent Lines (Normally Visible, Expands on Hover) */}
                                    <div className="absolute top-0 left-0 w-[1px] h-10 bg-cyan-500/40 group-hover:bg-cyan-400 group-hover:h-full transition-all duration-500" />
                                    <div className="absolute top-0 left-0 w-10 h-[1px] bg-cyan-500/40 group-hover:w-full transition-all duration-500" />

                                    <div>
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="w-9 h-9 rounded-xl bg-slate-950 border border-white/10 text-gray-400 flex items-center justify-center text-sm group-hover:text-cyan-400 group-hover:border-cyan-500/30 transition-all duration-300">
                                                {icons[index]}
                                            </div>
                                            <div className="text-[10px] font-mono text-gray-500 tracking-wider group-hover:text-cyan-400/80 transition-colors">
                                                {skill.metric}
                                            </div>
                                        </div>

                                        <h4 className="text-sm font-bold text-white tracking-wide group-hover:text-cyan-400 transition-colors duration-300">
                                            {skill.title}
                                        </h4>
                                        <p className="text-gray-500 text-[11px] leading-relaxed mt-2 group-hover:text-gray-400 transition-colors duration-300">
                                            {skill.desc}
                                        </p>
                                    </div>

                                    <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between">
                                        <span className="text-[9px] uppercase tracking-widest font-mono text-gray-600">Performance</span>
                                        <span className="text-xs font-mono font-bold text-cyan-400">
                                            {skill.value}
                                        </span>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                </div>

            </div>
        </section>
    );
}