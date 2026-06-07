"use client";
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FaYoutube,
    FaInstagram,
    FaTwitter,
    FaArrowRight,
    FaTerminal,
    FaUser,
    FaPaperPlane,
    FaVideo,
    FaUsers,
    FaHeart,
    FaRobot
} from 'react-icons/fa';

const Introduction = () => {
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: "Hey! I'm Alex's AI Manager. Ask me about his content or stats!" }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const chatEndRef = useRef(null);

    const stats = [
        { number: "500K+", label: "Followers", icon: <FaUsers /> },
        { number: "12M+", label: "Views", icon: <FaVideo /> },
        { number: "8.5%", label: "Engagement", icon: <FaHeart /> }
    ];

    const niches = [
        "Tech Reviews",
        "Cinematic Vlogging",
        "AI Trends",
        "Gaming"
    ];

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const getBotResponse = (input) => {
        const text = input.toLowerCase();
        if (text.includes('stat') || text.includes('follower') || text.includes('sub')) {
            return "Alex currently commands a community of 500K+ creators across YouTube and Instagram, averaging 12 Million+ views monthly!";
        }
        if (text.includes('brand') || text.includes('work') || text.includes('collab') || text.includes('sponsor')) {
            return "He partners with top global brands. Hit 'Let's Collaborate' to get his Media Kit!";
        }
        if (text.includes('setup') || text.includes('camera') || text.includes('gear')) {
            return "Alex shoots on the Sony FX3 with a 24-70mm lens, edited in Premiere Pro.";
        }
        return "Alex is open to sponsorships and brand deals. Let me know if you need specific analytics!";
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const userMsg = inputValue;
        setMessages(prev => [...prev, { id: Date.now(), type: 'user', text: userMsg }]);
        setInputValue('');
        setIsTyping(true);

        setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: getBotResponse(userMsg) }]);
        }, 1200);
    };

    const iconVariants = {
        hover: { scale: 1.2, rotate: 8, transition: { type: "spring", stiffness: 400, damping: 10 } }
    };

    return (
        <section id="about" className="py-12 md:py-16 relative overflow-hidden  text-white">
            {/* Background Blurs */}
            <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

            {/* Standard Full Container */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Heading */}
                <div className="text-center mb-10">
                  <h2 className="text-2xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-400 via-gray-200 to-gray-500 bg-clip-text text-transparent">
  Creating digital stories
</h2>
                    <div className="relative flex justify-center ">
                    <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-cyan-500 to-transparent mx-auto mt-4" />
                    </div>
                </div>

                {/* 2-Column Layout */}
                <div className="grid md:grid-cols-12 gap-4 items-center w-full">
                    
                    {/* COLUMN 1: IMAGE CARD */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="md:col-span-6 w-full max-w-md mx-auto md:mr-0 pr-0 md:pr-2"
                    >
                        <div className="group relative rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-slate-900 aspect-[3/4] transition-all duration-500 hover:border-cyan-500/30 hover:shadow-cyan-500/5">
                            {/* Grayscale to Color image animation on hover */}
                            <img 
                                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600" 
                                alt="Profile" 
                                className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                            />
                            {/* Smooth overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent transition-opacity duration-500 group-hover:from-slate-950/90" />
                            
                            {/* Identity info overlay */}
                            <div className="absolute bottom-6 left-6 right-6 transform transition-transform duration-500 group-hover:translate-y-[-4px]">
                                <h3 className="text-2xl font-bold text-white tracking-wide">Alex J. Portman</h3>
                                <p className="text-xs text-cyan-400 font-medium">Digital Creator</p>
                                
                                <div className="flex gap-4 mt-4 text-base text-gray-400">
                                    <motion.div variants={iconVariants} whileHover="hover" className="cursor-pointer hover:text-cyan-400">
                                        <FaYoutube />
                                    </motion.div>
                                    <motion.div variants={iconVariants} whileHover="hover" className="cursor-pointer hover:text-cyan-400">
                                        <FaInstagram />
                                    </motion.div>
                                    <motion.div variants={iconVariants} whileHover="hover" className="cursor-pointer hover:text-cyan-400">
                                        <FaTwitter />
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* COLUMN 2: BIO & CHATBOT */}
                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="md:col-span-6 space-y-4 w-full max-w-md mx-auto md:ml-0 pl-0 md:pl-2"
                    >
                        {/* Bio text & Niches */}
                        <div className="space-y-2.5">
                            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                                I engineer high-fidelity visual assets, deep-dive technical reviews, and high-energy live entertainment. Bridging the gap between brands and audiences.
                            </p>
                            
                            {/* Badges */}
                            <div className="flex flex-wrap gap-1.5">
                                {niches.map((n, i) => (
                                    <span key={i} className="text-[10px] bg-white/5 border border-white/10 text-cyan-400 px-2.5 py-0.5 rounded">
                                        {n}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Chatbot Box (Height Increased to h-[300px]) */}
                        <div className="rounded-xl border border-white/10 bg-slate-900/60 backdrop-blur-md flex flex-col h-[300px] shadow-lg overflow-hidden">
                            {/* Header */}
                            <div className="bg-slate-950/80 px-3 py-2 border-b border-white/5 flex items-center justify-between">
                                <div className="flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
                                    <span className="text-[10px] font-bold text-cyan-400 tracking-wider flex items-center gap-1">
                                        <FaTerminal className="text-[9px]" /> Creator Copilot
                                    </span>
                                </div>
                                <span className="text-[9px] bg-cyan-500/10 border border-cyan-500/20 px-1.5 py-0.5 rounded text-cyan-400">AI Active</span>
                            </div>

                            {/* Messages Container with Animation */}
                            <div className="flex-1 overflow-y-auto p-3 space-y-2 scrollbar-thin">
                                <AnimatePresence initial={false}>
                                    {messages.map((msg) => (
                                        <motion.div 
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                            key={msg.id} 
                                            className={`flex gap-2 max-w-[90%] ${msg.type === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                                        >
                                            <div className={`rounded-lg px-2.5 py-1.5 text-[11px] leading-normal ${msg.type === 'user' ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white' : 'bg-slate-800/80 text-gray-200 border border-white/5'}`}>
                                                {msg.text}
                                            </div>
                                        </motion.div>
                                    ))}
                                    {isTyping && (
                                        <motion.div 
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="flex gap-2 max-w-[80%]"
                                        >
                                            <div className="bg-slate-800/80 border border-white/5 rounded-lg px-2.5 py-1.5 flex items-center gap-1">
                                                <span className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                                <span className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                                <div ref={chatEndRef} />
                            </div>

                            {/* Suggestion Chips */}
                            <div className="p-1 bg-slate-950/40 flex gap-1 overflow-x-auto whitespace-nowrap border-t border-white/5">
                                {["Stats 📈", "Sponsorships 💼", "Gear 📸"].map((query, idx) => (
                                    <button 
                                        key={idx} 
                                        type="button"
                                        onClick={() => setInputValue(query)}
                                        className="text-[9px] px-2 py-0.5 bg-slate-800 hover:bg-cyan-500/10 border border-white/10 rounded text-gray-300 hover:text-cyan-400 transition-all duration-200"
                                    >
                                        {query}
                                    </button>
                                ))}
                            </div>

                            {/* Input Form */}
                            <form onSubmit={handleSendMessage} className="p-2 bg-slate-950/60 flex gap-1.5">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder="Ask Alex's AI..."
                                    className="flex-1 bg-slate-800 text-[11px] rounded-md px-2.5 py-1.5 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
                                />
                                <button type="submit" className="bg-gradient-to-r from-cyan-500 to-blue-600 px-2.5 rounded-md flex items-center justify-center text-white active:scale-95 transition-transform">
                                    <FaPaperPlane className="text-[10px]" />
                                </button>
                            </form>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-3 gap-2">
                            {stats.map((st, i) => (
                                <motion.div 
                                    whileHover={{ y: -2 }}
                                    key={i} 
                                    className="bg-white/5 border border-white/5 rounded-lg p-2 flex items-center gap-2 transition-all duration-300 hover:bg-white/10 group/stat"
                                >
                                    <motion.div 
                                        whileHover={{ scale: 1.1, rotate: 5 }} 
                                        className="w-6 h-6 rounded bg-slate-800 border border-cyan-500/10 text-cyan-400 flex items-center justify-center text-xs flex-shrink-0 group-hover/stat:border-cyan-500/30"
                                    >
                                        {st.icon}
                                    </motion.div>
                                    <div>
                                        <div className="text-xs font-bold text-white">{st.number}</div>
                                        <div className="text-[9px] text-gray-400 font-medium">{st.label}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* CTA Button with Animation */}
                        <div className="pt-0.5">
                            <motion.button 
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="group px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-[11px] uppercase tracking-wider font-bold rounded-full hover:opacity-95 transition-all inline-flex items-center gap-1.5 shadow-md shadow-cyan-500/5"
                            >
                                Let's Collaborate 
                                <FaArrowRight className="text-[10px] group-hover:translate-x-1 transition-transform duration-300" />
                            </motion.button>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Introduction;