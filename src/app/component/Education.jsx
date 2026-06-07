"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCertificate, FaRocket, FaTerminal } from 'react-icons/fa';

export default function UniqueEducationSection() {
    const educationData = [
        {
            id: 1,
            period: "2022 — 2026",
            title: "Computer Science & Engineering",
            inst: "International University",
            desc: "Core focus on intelligent systems, creative coding, and dynamic media infrastructure.",
            badge: "Degree",
            icon: <FaGraduationCap />
        },
        {
            id: 2,
            period: "2025",
            title: "AI Video & Automation Architecture",
            inst: "Creator Institute Global",
            desc: "Programmatic engine creation, building automated visual hooks, and cloud rendering systems.",
            badge: "Expert",
            icon: <FaTerminal />
        },
        {
            id: 3,
            period: "2024",
            title: "Advanced Motion Systems & Frontend",
            inst: "Tech Academy",
            desc: "Immersive interaction models, component lifecycles, and performance engineering.",
            badge: "Design",
            icon: <FaCertificate />
        }
    ];

    return (
        <section id="education" className="py-20 relative overflow-hidden text-white">
            {/* Ambient Background Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-60 pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-stretch">
                    
                    {/* Left Column: Asymmetric Image Canvas with Fused Border */}
                    <div className="lg:col-span-5 relative flex items-center justify-center min-h-[450px] lg:min-h-auto">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
                        
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="relative w-full max-w-[380px] h-full flex flex-col justify-between p-6 rounded-3xl border border-white/5 bg-slate-900/20 backdrop-blur-xl overflow-hidden group"
                        >
                            {/* Graduation Image Frame with High-End Clip-path feel */}
                            <div className="w-full h-[320px] rounded-2xl overflow-hidden relative border border-white/10 shadow-2xl bg-slate-950">
                                <img 
                                    src="https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTOngGw93kMDmw1GI0HpZHZkNSSv5Oykqc6KpfhKfNUrlX6V8xgNBlcJHazJtJTcfYc2hhFmoHwSS-ce7c" 
                                    alt="Student Graduation Portrait" 
                                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700 ease-out"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />
                                
                                {/* Absolute Badge on Image */}
                                <div className="absolute top-4 right-4 bg-cyan-500/10 backdrop-blur-md border border-cyan-500/30 text-cyan-400 font-mono text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-md shadow-lg">
                                    Class of 2026
                                </div>
                            </div>

                            {/* Creative Text Frame at bottom of the canvas */}
                            <div className="mt-6">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                                    <h4 className="text-xs uppercase font-mono tracking-widest text-gray-400 group-hover:text-cyan-400 transition-colors">Academic Blueprint</h4>
                                </div>
                                <p className="text-sm font-bold text-white tracking-wide leading-snug">
                                    Bridging the gap between certified technical frameworks & creative production.
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Interconnected Futuristic Timeline Feed */}
                    <div className="lg:col-span-7 flex flex-col justify-center">
                        <div className="mb-10 pl-4">
                            <div className="text-xs font-mono tracking-widest text-cyan-400 uppercase">Chronicle</div>
                            <h2 className="text-2xl md:text-4xl font-bold tracking-tight mt-1 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-700 bg-clip-text text-transparent">
                                Education & 
                                Milestones
                            </h2>
                        </div>

                        <div className="space-y-4 relative pl-4 border-l border-white/5">
                            {/* Absolute Connecting Glowing Line */}
                            <div className="absolute left-0 top-6 bottom-6 w-[1px] bg-gradient-to-b from-cyan-500/50 via-blue-500/20 to-transparent" />

                            {educationData.map((item, index) => (
                                <motion.div
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    whileHover={{ x: 6 }}
                                    key={item.id}
                                    className="group relative rounded-2xl border border-white/5 bg-slate-900/40 p-5 flex flex-col sm:flex-row gap-4 items-start transition-all duration-300 hover:border-cyan-500/20 hover:bg-slate-900/60"
                                >
                                    {/* Timeline Node Dot */}
                                    <div className="absolute -left-[21px] top-7 w-2 h-2 rounded-full bg-slate-950 border border-cyan-400/60 group-hover:bg-cyan-400 group-hover:scale-125 transition-all duration-300" />

                                    {/* Glass Icon Pod */}
                                    <div className="w-11 h-11 rounded-xl bg-slate-950 border border-white/10 text-gray-400 flex items-center justify-center text-lg flex-shrink-0 group-hover:text-cyan-400 group-hover:border-cyan-500/30 transition-all duration-300 shadow-inner">
                                        {item.icon}
                                    </div>

                                    {/* Details Container */}
                                    <div className="flex-grow w-full">
                                        <div className="flex items-start justify-between gap-2 flex-wrap sm:flex-nowrap">
                                            <div>
                                                <span className="text-[10px] font-mono tracking-wider text-cyan-400/80">{item.period}</span>
                                                <h3 className="text-sm font-bold text-white tracking-wide mt-0.5 group-hover:text-cyan-400 transition-colors duration-300">
                                                    {item.title}
                                                </h3>
                                            </div>
                                            <span className="text-[9px] uppercase font-mono tracking-widest text-gray-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded-md">
                                                {item.badge}
                                            </span>
                                        </div>
                                        
                                        <div className="text-[11px] text-gray-400 font-medium mt-1">{item.inst}</div>
                                        <p className="text-gray-500 text-[11px] leading-relaxed mt-2.5 group-hover:text-gray-300 transition-colors duration-300">
                                            {item.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}