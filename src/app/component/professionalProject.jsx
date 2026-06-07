"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    FaExternalLinkAlt, 
    FaPlay, 
    FaVideo, 
    FaChartBar, 
    FaFileInvoiceDollar, 
    FaRobot 
} from 'react-icons/fa';

export default function ProfessionalProject() {
    const [activeTab, setActiveTab] = useState('All');

    const tabs = ['All', 'Automation', 'Branding', 'Production'];

    // কন্টেন্ট ক্রিয়েটর ডাটা
    const projects = [
        {
            id: 1,
            category: "Automation",
            title: "Faceless AI Automation Pipeline",
            description: "Built a programmatic faceless workflow integrating GPT-4o and ElevenLabs to auto-generate daily short-form tech history videos.",
            metrics: "12.4M+ Total Views",
            tools: ["Python", "ElevenLabs", "GPT-4o"],
            icon: <FaRobot />,
            link: "#",
            imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop"
        },
        {
            id: 2,
            category: "Branding",
            title: "Tech-Wear Merch Capsule Drop",
            description: "Complete design, 3D clothing mockup generation, and e-commerce release strategy optimized for live stream community engagement.",
            metrics: "$45K Revenue (48hrs)",
            tools: ["Blender", "Shopify", "Merch"],
            icon: <FaChartBar />,
            link: "#",
            imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop"
        },
        {
            id: 3,
            category: "Production",
            title: "4K Cinematic Travel Vlog Series",
            description: "A 6-part hyper-stylized travel documentary filmed across Asia, featuring custom LUTs and advanced ambient sound design.",
            metrics: "Sony FX3 • DaVinci",
            tools: ["LUTs", "Premiere", "Coloring"],
            icon: <FaVideo />,
            link: "#",
            imageUrl: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=600&auto=format&fit=crop"
        },
        {
            id: 4,
            category: "Branding",
            title: "Interactive Creator Media Kit",
            description: "A dynamic portfolio deck for sponsorships, integrating directly with YouTube & Twitch APIs to show live-updating metrics.",
            metrics: "85% Brand Conversion",
            tools: ["Next.js", "Tailwind", "API"],
            icon: <FaFileInvoiceDollar />,
            link: "#",
            imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop"
        },
        {
            id: 5,
            category: "Production",
            title: "Short-Form Vertical Content Engine",
            description: "Engineered a rapid editing asset-pack with pre-made sound effects and visual hooks designed to force a 70% retention rate.",
            metrics: "3.5x Production Speed",
            tools: ["CapCut", "Premiere", "Hooks"],
            icon: <FaPlay />,
            link: "#",
            imageUrl: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=600&auto=format&fit=crop"
        }
    ];

    const filteredProjects = activeTab === 'All' 
        ? projects 
        : projects.filter(p => p.category === activeTab);

    return (
        <section id="projects" className="py-12 md:py-16 relative overflow-hidden  text-white">
            {/* Background Blurs */}
            <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

            {/* Main Container */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Heading */}
                <div className="text-center mb-10">
                    <h2 className="text-2xl font-bold md:text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-400 via-gray-200 to-gray-500 bg-clip-text text-transparent">
                        Featured Creator Projects
                    </h2>
                    <div className="relative flex justify-center mt-2">
                        <div className="h-0.5 w-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
                    </div>
                </div>

                {/* Tab System */}
                <div className="flex justify-center items-center gap-1.5 mb-10 overflow-x-auto pb-2 whitespace-nowrap scrollbar-none">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 border ${
                                activeTab === tab 
                                    ? 'border-cyan-500/30 text-cyan-400 bg-cyan-500/10' 
                                    : 'border-white/5 text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Projects Grid - 1 Line a 2 Ta Card */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                whileHover={{ 
                                    y: -4,
                                    borderColor: "rgba(34, 211, 238, 0.35)",
                                    boxShadow: "0 10px 30px -10px rgba(6, 182, 212, 0.15)"
                                }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                key={project.id}
                                className="group relative rounded-xl border border-white/10 bg-slate-900/40 backdrop-blur-md overflow-hidden flex flex-row items-center h-[160px] cursor-pointer"
                            >
                                {/* Left Side: Block Image with Hover Zoom */}
                                <div className="w-[160px] h-full relative overflow-hidden bg-slate-950 flex-shrink-0 border-r border-white/5">
                                    <img 
                                        src={project.imageUrl} 
                                        alt={project.title} 
                                        className="w-full h-full object-cover opacity-60 filter contrast-[1.1] brightness-[0.8] group-hover:opacity-100 group-hover:brightness-100 group-hover:scale-105 transition-all duration-500 ease-out"
                                    />
                                    {/* Vertical Line Overlay */}
                                    <div className="absolute inset-y-0 right-0 w-[1px] bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent group-hover:via-cyan-500/40 transition-all duration-300" />
                                </div>

                                {/* Right Side: Content Area */}
                                <div className="p-4.5 flex flex-col justify-between h-full flex-grow overflow-hidden">
                                    <div>
                                        {/* Category Badge & Icon */}
                                        <div className="flex items-center justify-between mb-1.5">
                                            <span className="text-[9px] uppercase tracking-widest font-bold text-cyan-400/90 bg-cyan-500/5 px-2 py-0.5 rounded border border-cyan-500/10">
                                                {project.category}
                                            </span>
                                            {/* Icon Pop Effect */}
                                            <motion.div 
                                                variants={{
                                                    hover: { scale: 1.15, rotate: 5 }
                                                }}
                                                className="text-gray-400 text-sm group-hover:text-cyan-400 transition-colors duration-300"
                                            >
                                                {project.icon}
                                            </motion.div>
                                        </div>

                                        {/* Title & Description */}
                                        <h3 className="text-sm font-bold text-white tracking-wide truncate group-hover:text-cyan-400 transition-colors duration-300">
                                            {project.title}
                                        </h3>
                                        <p className="text-gray-400 text-[11px] leading-relaxed line-clamp-2 mt-1.5 group-hover:text-gray-300 transition-colors duration-300">
                                            {project.description}
                                        </p>
                                    </div>

                                    {/* Card Footer */}
                                    <div className="flex items-center justify-between pt-2.5 border-t border-white/5 mt-1">
                                        {/* Metrics */}
                                        <span className="text-[10px] font-semibold text-cyan-400/90 tracking-wide truncate max-w-[170px]">
                                            🚀 {project.metrics}
                                        </span>

                                        {/* View Project Link */}
                                        <motion.a 
                                            whileHover={{ scale: 1.05, x: 2 }}
                                            href={project.link} 
                                            className="hover:text-cyan-400 text-gray-400 flex items-center gap-1 transition-colors text-[10px] font-semibold tracking-wider flex-shrink-0"
                                        >
                                            VIEW <FaExternalLinkAlt className="text-[8px]" />
                                        </motion.a>
                                    </div>
                                </div>

                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

            </div>
        </section>
    );
}