"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaCheckCircle, FaYoutube, FaInstagram, FaTwitch } from 'react-icons/fa';

export default function TestimonialSection() {
    const testimonialsData = [
        {
            id: 1,
            name: "Alex Rivera",
            handle: "@alex_tech_reviews",
            platform: <FaYoutube className="text-red-500" />,
            role: "Tech YouTuber (1M+ Subs)",
            quote: "Working together completely transformed my channel's pacing. The hook scripting strategies boosted our first-30-seconds retention by a massive 40%. Absolutely legendary execution!",
            resultMetric: "Retention Rate",
            resultValue: "+40%"
        },
        {
            id: 2,
            name: "Sarah Jenkins",
            handle: "@sarah.fitsoul",
            platform: <FaInstagram className="text-pink-500" />,
            role: "Fitness Creator",
            quote: "The automated short-form video workflow changed the game for me. I went from uploading twice a week to daily high-quality Reels without burning out. My reach skyrocketed!",
            resultMetric: "Monthly Views",
            resultValue: "2.4M"
        },
        {
            id: 3,
            name: "Marcus Vance",
            handle: "@marcus_builds",
            platform: <FaTwitch className="text-purple-500" />,
            role: "Gaming Streamer & Creator",
            quote: "The thumbnail psychologies and editing dynamic zooms match perfectly with the current algorithm. The engagement on my long-form content is at an all-time high.",
            resultMetric: "CTR Average",
            resultValue: "12.8%"
        }
    ];

    const duplicatedData = [...testimonialsData, ...testimonialsData];

    return (
        <section className="py-24 relative overflow-hidden text-white border-b border-white/5">
            {/* Ambient Cyan & Blue Glowing Shadows */}
            <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Heading: First word capitalized, rest lowercase as requested */}
                <div className="text-center mb-20">
                    <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-gray-400 via-gray-200 to-gray-500 bg-clip-text text-transparent">
                        Creator Testimonials
                    </h2>
                    <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-cyan-500 to-transparent mx-auto mt-4" />
                </div>
            </div>

            {/* Slider Container Box */}
            <div className="relative w-full overflow-hidden flex items-center py-4">
                {/* Infinite Scrolling Track Wrapper */}
                <motion.div 
                    className="flex gap-6 whitespace-nowrap px-4"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        ease: "linear",
                        duration: 15, 
                        repeat: Infinity
                    }}
                >
                    {duplicatedData.map((item, index) => (
                        <motion.div
                            key={`${item.id}-${index}`}
                            whileHover={{ scale: 1.02 }}
                            className="inline-block w-[300px] md:w-[360px] whitespace-normal relative rounded-2xl border border-white/5 bg-slate-900/20 p-6 flex flex-col justify-between backdrop-blur-md transition-all duration-300 group overflow-hidden hover:border-cyan-500/40"
                        >
                            <div className="absolute top-0 left-0 w-[1px] h-10 bg-cyan-500/40 group-hover:bg-cyan-400 group-hover:h-full transition-all duration-500" />
                            <div className="absolute top-0 left-0 w-10 h-[1px] bg-cyan-500/40 group-hover:w-full transition-all duration-500" />

                            <div>
                                {/* Top Identity Bar */}
                                <div className="flex items-start justify-between gap-2 mb-6">
                                    <div className="flex items-center gap-3">
                                        {/* Avatar Mask */}
                                        <div className="w-10 h-10 rounded-full border border-white/10 p-0.5 bg-slate-950 group-hover:border-cyan-400 transition-colors duration-300">
                                            <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center font-mono font-bold text-xs text-cyan-400">
                                                {item.name[0]}{item.name.split(' ')[1]?.[0] || ''}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-1.5">
                                                <h4 className="text-xs font-bold text-white tracking-wide">{item.name}</h4>
                                                <FaCheckCircle className="text-cyan-400 text-[10px]" />
                                            </div>
                                            <span className="text-[10px] font-mono text-gray-500 block">{item.handle}</span>
                                        </div>
                                    </div>
                                    
                                    {/* Small Platform Indicator icon */}
                                    <div className="text-sm bg-slate-950/60 p-1.5 rounded-lg border border-white/5 group-hover:border-white/10 transition-colors">
                                        {item.platform}
                                    </div>
                                </div>

                                {/* Quote Content */}
                                <div className="relative">
                                    <FaQuoteLeft className="text-cyan-500/10 text-3xl absolute -top-4 -left-2 pointer-events-none" />
                                    <p className="text-gray-400 text-[11px] leading-relaxed relative z-10 font-medium group-hover:text-gray-300 transition-colors duration-300">
                                        "{item.quote}"
                                    </p>
                                </div>
                                
                                {/* Client Niche/Role Tag */}
                                <div className="text-[10px] font-mono text-cyan-400/70 mt-3">
                                    // {item.role}
                                </div>
                            </div>

                            {/* Bottom Metric Tag */}
                            <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between font-mono">
                                <span className="text-[9px] uppercase tracking-widest text-gray-600">Growth Proof</span>
                                <span className="text-xs font-bold text-cyan-400">
                                    {item.resultValue} <span className="text-[9px] text-gray-500 font-normal">({item.resultMetric})</span>
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}