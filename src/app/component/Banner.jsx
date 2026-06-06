"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    FaDownload,
    FaArrowRight,
    FaVideo,
    FaPenNib,
    FaUsers,
    FaTwitter,
    FaLinkedin,
    FaInstagram,
    FaEnvelope,
    FaYoutube,
    FaPlay
} from 'react-icons/fa';
import { HiOutlineSparkles } from 'react-icons/hi';

// Live Counter hook for unique user engagement
const Counter = ({ from, to, duration = 2 }) => {
    const [count, setCount] = useState(from);
    useEffect(() => {
        let start = from;
        const end = parseInt(to);
        if (start === end) return;
        
        let totalMiliseconds = duration * 1000;
        let stepTime = Math.abs(Math.floor(totalMiliseconds / (end - start)));
        
        let timer = setInterval(() => {
            start += 1;
            setCount(start);
            if (start === end) clearInterval(timer);
        }, stepTime);
        
        return () => clearInterval(timer);
    }, [from, to, duration]);
    
    return <span>{count}</span>;
};

const Banner = () => {
    const [textIndex, setTextIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    const roles = ["Digital Creator", "Video Editor", "Storyteller", "Creative Director"];

    useEffect(() => {
        const currentRole = roles[textIndex];
        if (isDeleting) {
            if (displayText === '') {
                setIsDeleting(false);
                setTextIndex((prev) => (prev + 1) % roles.length);
            } else {
                const timeout = setTimeout(() => setDisplayText(displayText.slice(0, -1)), 60);
                return () => clearTimeout(timeout);
            }
        } else {
            if (displayText === currentRole) {
                const timeout = setTimeout(() => setIsDeleting(true), 2500);
                return () => clearTimeout(timeout);
            } else {
                const timeout = setTimeout(() => setDisplayText(currentRole.slice(0, displayText.length + 1)), 80);
                return () => clearTimeout(timeout);
            }
        }
    }, [displayText, isDeleting, textIndex]);

    const socialLinks = [
        { icon: <FaYoutube />, url: 'https://youtube.com/' },
        { icon: <FaInstagram />, url: 'https://instagram.com/' },
        { icon: <FaTwitter />, url: 'https://twitter.com/' },
        { icon: <FaLinkedin />, url: 'https://linkedin.com/' },
        { icon: <FaEnvelope />, url: 'mailto:hello@example.com' }
    ];

    // Variants for Social Bar Staggered Animation
    const socialContainerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.2 }
        }
    };

    const socialItemVariants = {
        hidden: { opacity: 0, y: -20 },
        visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120 } }
    };

    return (
        <section className="relative w-full py-12 md:py-2 overflow-hidden bg-transparent select-none">
            {/* Absolute Ambient Light Rays */}
            <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-[150px] pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    
                    {/* UNIQUE VERTICAL SOCIAL BAR with Staggered Entrance */}
                    <motion.div 
                        className="hidden xl:flex lg:col-span-1 flex-col items-center gap-6 relative"
                        variants={socialContainerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.div 
                            className="w-[1px] h-20 bg-gradient-to-b from-transparent to-gray-700"
                            initial={{ height: 0 }}
                            animate={{ height: 80 }}
                            transition={{ duration: 1 }}
                        />
                        {socialLinks.map((social, index) => (
                            <motion.a
                                key={index}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                variants={socialItemVariants}
                                className="w-9 h-9 flex items-center justify-center bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-all duration-300 text-base shadow-lg backdrop-blur-sm"
                                whileHover={{ scale: 1.18, rotate: 12, y: -3, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                                whileTap={{ scale: 0.93 }}
                            >
                                {social.icon}
                            </motion.a>
                        ))}
                        <div className="w-[1px] h-20 bg-gradient-to-t from-transparent to-gray-700" />
                    </motion.div>

                    {/* MAIN TEXT CONTENT (Lg Side - 6 Columns) */}
                    <div className="col-span-1 lg:col-span-7 xl:col-span-6 text-center lg:text-left">
                        {/* Split Text Heading */}
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-3 leading-[1.1]">
                            <motion.span 
                                className="block text-white"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                Sarah
                            </motion.span>
                            <motion.span 
                                className="block bg-gradient-to-r from-gray-400 via-gray-200 to-gray-500 bg-clip-text text-transparent"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                Johnson
                            </motion.span>
                        </h1>

                        {/* Typing Animation Area */}
                        <div className="h-10 flex items-center justify-center lg:justify-start gap-2 mb-4">
                            <span className="text-lg text-gray-400 font-medium">Specialized in</span>
                            <div className="relative">
                                <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                                    {displayText}
                                </span>
                                <motion.span 
                                    className="inline-block w-[2px] h-5 bg-cyan-400 ml-1"
                                    animate={{ opacity: [1, 0, 1] }}
                                    transition={{ repeat: Infinity, duration: 0.8 }}
                                />
                            </div>
                        </div>

                        {/* Clean Description */}
                        <motion.p 
                            className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-xl mb-6 mx-auto lg:mx-0"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                        >
                            I craft high-retention visual stories that empower brands. Transforming complex ideas into cinematic, bite-sized, and long-form experiences that engage millions worldwide.
                        </motion.p>

                        {/* Minimalist Micro Services */}
                        <div className="flex flex-wrap gap-2.5 justify-center lg:justify-start mb-6">
                            {[
                                { icon: <FaVideo />, label: "Cinematic Editing" },
                                { icon: <FaPenNib />, label: "Hook Writing" },
                                { icon: <FaUsers />, label: "Audience Growth" }
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    className="flex items-center gap-2 px-3 py-1.5 bg-neutral-900/40 border border-white/5 backdrop-blur-xl rounded-xl text-xs text-gray-300"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 + idx * 0.1 }}
                                    whileHover={{ y: -2, borderColor: "rgba(34,211,238,0.2)", scale: 1.02 }}
                                >
                                    <span className="text-cyan-400">{item.icon}</span>
                                    <span>{item.label}</span>
                                </motion.div>
                            ))}
                        </div>

                        {/* Interactive Dynamic Action Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                            <motion.button
                                whileHover={{ scale: 1.03, boxShadow: "0 10px 20px -10px rgba(255,255,255,0.1)" }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full sm:w-auto px-6 py-3 bg-white text-black font-bold rounded-xl text-sm flex items-center justify-center gap-2 transition-all"
                            >
                                Let's Talk <FaArrowRight className="text-xs" />
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.08)" }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full sm:w-auto px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-gray-300 font-semibold flex items-center justify-center gap-2 transition-all"
                            >
                                <FaDownload className="text-xs text-gray-400" /> Media Kit
                            </motion.button>
                        </div>
                    </div>

                    {/* UNIQUE ASYMMETRIC IMAGE AREA with Smooth Floating & Hover Parallax */}
                    <div className="col-span-1 lg:col-span-5 text-center lg:text-left flex justify-center items-center">
                        <motion.div 
                            className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-85 md:h-85 cursor-pointer"
                            animate={{ y: [0, -8, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                        >
                            
                            {/* Decorative Geometric Back-Frame */}
                            <motion.div 
                                className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-blue-500/10 rounded-2xl -rotate-6 scale-95 border border-cyan-500/30"
                                animate={{ rotate: [-6, -4, -6] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            />

                            {/* Main Frame Wrapper with Parallax Hover and Scale */}
                            <motion.div 
                                className="absolute inset-0 bg-neutral-900 border border-white/10 rounded-2xl p-2 overflow-hidden shadow-2xl z-10"
                                whileHover={{ rotate: 2, scale: 1.04, rotateX: 5, rotateY: -5 }}
                                transition={{ type: "spring", stiffness: 150, damping: 15 }}
                            >
                                <div className="w-full h-full relative overflow-hidden rounded-xl">
                                    <motion.img 
                                        src="banner.avif" 
                                        alt="Sarah Johnson" 
                                        className="w-full h-full object-cover grayscale-[15%]"
                                        whileHover={{ scale: 1.08, filter: "grayscale(0%)" }}
                                        transition={{ duration: 0.4 }}
                                    />
                                    {/* Abstract High-Tech Lines Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 pointer-events-none" />
                                </div>
                            </motion.div>

                            {/* UNIQUE FLOATING METRIC CARD 1 (Top-Left) */}
                            <motion.div 
                                className="absolute -top-4 -left-6 bg-black/80 border border-white/10 backdrop-blur-md p-3 rounded-xl shadow-2xl z-20 hidden sm:flex items-center gap-3"
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.6 }}
                                whileHover={{ scale: 1.08, y: -4, borderColor: "rgba(255,255,255,0.2)" }}
                            >
                                <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center text-red-500 text-xs">
                                    <FaPlay />
                                </div>
                                <div className="text-left leading-none">
                                    <h4 className="text-white text-sm font-bold tracking-tight">
                                        <Counter from={0} to={12} duration={1.5} />M+
                                    </h4>
                                    <span className="text-[10px] text-gray-500">Total Views</span>
                                </div>
                            </motion.div>

                            {/* UNIQUE FLOATING METRIC CARD 2 (Bottom-Right) */}
                            <motion.div 
                                className="absolute -bottom-4 -right-4 bg-black/80 border border-cyan-500/30 backdrop-blur-md p-3 rounded-xl shadow-2xl z-20 flex items-center gap-3"
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.8 }}
                                whileHover={{ scale: 1.08, y: -4, borderColor: "rgba(34,211,238,0.6)" }}
                            >
                                <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping absolute -top-0.5 -right-0.5" />
                                <div className="text-left leading-none">
                                    <span className="text-[9px] text-cyan-400 uppercase tracking-widest font-bold">Retention</span>
                                    <h4 className="text-white text-base font-extrabold mt-0.5">84.2%</h4>
                                </div>
                            </motion.div>

                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Banner;