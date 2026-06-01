"use client";
import React, { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
    FaUserCircle,
    FaFolderOpen,
    FaArrowRight,
    FaGithub,
    FaLinkedin,
    FaTwitter,
    FaCode,
    FaRocket,
    FaAward,
    FaCheckCircle,
    FaStar,
    FaHeart
} from 'react-icons/fa';

const Introduction = () => {
    const [hoveredSkill, setHoveredSkill] = useState(null);

    const stats = [
        { number: "4+", label: "Years Experience", icon: <FaCode /> },
        { number: "25+", label: "Projects Done", icon: <FaRocket /> },
        { number: "15+", label: "Happy Clients", icon: <FaAward /> }
    ];

    const skills = [
        "Frontend Development",
        "Backend Development",
        "UI/UX Design",
        "Database Management"
    ];

    return (
        <section className="py-20 md:py-28 relative overflow-hidden">
            {/* Floating Background Elements */}
            <motion.div
                className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-full blur-3xl"
                animate={{
                    x: [0, 100, 0],
                    y: [0, 50, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-full blur-3xl"
                animate={{
                    x: [0, -100, 0],
                    y: [0, -50, 0],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">

                {/* Section Header with Enhanced Animation */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        animate={{
                            boxShadow: ["0px 0px 0px rgba(6, 182, 212, 0)", "0px 0px 20px rgba(6, 182, 212, 0.3)", "0px 0px 0px rgba(6, 182, 212, 0)"]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-sm uppercase tracking-wider text-cyan-400 font-semibold inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-cyan-500/30"
                    >
                        Get to know me
                    </motion.span>

                    <div className="mt-6">
                        {/* Single line heading with cyan to blue gradient */}
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold ">
                            <span className="bg-gradient-to-r from-gray-100 via-gray-300 to-gray-400  bg-clip-text text-transparent mr-3">
                                About 
                            </span>
                            
                            <span className="bg-gradient-to-r from-gray-400 via-gray-300 to-gray-100 bg-clip-text text-transparent">
                                 Me
                            </span>
                        </h2>

                        {/* Awesome Animated Underline with cyan color */}
                        <div className="relative flex justify-center mt-6">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: 120 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="h-0.5 bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 rounded-full"
                            />
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                transition={{ duration: 0.5, delay: 0.6 }}
                                className="absolute -top-3"
                            >
                                <motion.div
                                    className="w-3 h-3 bg-cyan-400 rounded-full"
                                    animate={{ scale: [1, 1.3, 1] }}
                                    transition={{ duration: 1, repeat: Infinity }}
                                />
                            </motion.div>
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                transition={{ duration: 0.5, delay: 0.7 }}
                                className="absolute -bottom-3"
                            >
                                <motion.div
                                    className="w-2 h-2 bg-blue-400 rounded-full"
                                    animate={{ scale: [1, 1.5, 1] }}
                                    transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
                                />
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* Left Side - Image Section with Enhanced Animation */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                        className="relative group"
                    >
                        {/* Animated Border Effect with cyan */}
                        <motion.div
                            className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                            animate={{
                                scale: [1, 1.05, 1],
                                opacity: [0, 0.5, 0]
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                        />

                        {/* Main Image Card */}
                        <motion.div
                            className="relative rounded-2xl overflow-hidden shadow-2xl"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                        >
                            <img
                                src="https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=800"
                                alt="Professional Developer"
                                className="w-full h-[500px] object-cover object-top transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Overlay Gradient with cyan */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                            {/* Shine Effect */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-45"
                                initial={{ x: "-100%" }}
                                whileInView={{ x: "200%" }}
                                transition={{ duration: 1.5, delay: 0.5 }}
                            />

                            {/* Floating Card on Image with Pulse Animation */}
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3, duration: 0.5 }}
                                className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg"
                                whileHover={{ y: -5, scale: 1.02 }}
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs text-gray-500">Currently working on</p>
                                        <p className="text-sm font-semibold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">E-commerce Platform</p>
                                    </div>
                                    <motion.div
                                        className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center"
                                        whileHover={{ rotate: 360, scale: 1.1 }}
                                        transition={{ duration: 0.5 }}
                                        animate={{
                                            boxShadow: ["0px 0px 0px rgba(6, 182, 212, 0)", "0px 0px 15px rgba(6, 182, 212, 0.5)", "0px 0px 0px rgba(6, 182, 212, 0)"]
                                        }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    >
                                        <FaCode className="text-white text-sm" />
                                    </motion.div>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* Stats Floating Cards with Animation */}
                        <motion.div
                            initial={{ x: -30, opacity: 0, rotate: -10 }}
                            whileInView={{ x: 0, opacity: 1, rotate: 0 }}
                            transition={{ delay: 0.5, type: "spring" }}
                            className="absolute -left-4 top-20 bg-white/95 backdrop-blur-sm rounded-xl shadow-xl p-3 hidden md:block"
                            whileHover={{ scale: 1.1, x: -8, rotate: -5 }}
                        >
                            <div className="text-center">
                                <div className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">4+</div>
                                <div className="text-xs text-gray-500">Years</div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ x: 30, opacity: 0, rotate: 10 }}
                            whileInView={{ x: 0, opacity: 1, rotate: 0 }}
                            transition={{ delay: 0.6, type: "spring" }}
                            className="absolute -right-4 bottom-32 bg-white/95 backdrop-blur-sm rounded-xl shadow-xl p-3 hidden md:block"
                            whileHover={{ scale: 1.1, x: 8, rotate: 5 }}
                        >
                            <div className="text-center">
                                <div className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">25+</div>
                                <div className="text-xs text-gray-500">Projects</div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Side - Content with Enhanced Animations */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        {/* Description */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <motion.h3
                                className="text-2xl md:text-3xl font-bold mb-4"
                                animate={{
                                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                                }}
                                transition={{ duration: 5, repeat: Infinity }}
                            >
                                I'm <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent bg-[length:200%_auto]">Sarah Johnson</span>
                            </motion.h3>
                            <p className="text-gray-300 leading-relaxed">
                                A passionate MERN stack developer with 4+ years of experience building
                                modern, responsive, and scalable web applications. I specialize in creating
                                seamless user experiences with clean, efficient code.
                            </p>
                        </motion.div>

                        {/* Expertise List with 3D Hover Effect */}
                        <motion.div
                            className="grid sm:grid-cols-2 gap-4"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={{
                                visible: { transition: { staggerChildren: 0.1 } }
                            }}
                        >
                            {skills.map((skill, index) => (
                                <motion.div
                                    key={index}
                                    variants={{
                                        hidden: { opacity: 0, x: -20, rotateY: -90 },
                                        visible: { opacity: 1, x: 0, rotateY: 0 }
                                    }}
                                    whileHover={{ scale: 1.05, x: 5 }}
                                    className="flex items-center gap-3 group cursor-pointer"
                                    onMouseEnter={() => setHoveredSkill(index)}
                                    onMouseLeave={() => setHoveredSkill(null)}
                                >
                                    <motion.div
                                        className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                                        animate={hoveredSkill === index ? { scale: [1, 1.5, 1], rotate: [0, 180, 360] } : {}}
                                        transition={{ duration: 0.5 }}
                                    />
                                    <span className="text-gray-300 text-sm group-hover:text-cyan-400 transition-colors">{skill}</span>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Personal Projects Highlight with Animated Border */}
                        <motion.div
                            className="border-l-4 border-cyan-500 pl-6 py-2 relative overflow-hidden"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                            whileHover={{ x: 5 }}
                        >
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent"
                                initial={{ x: "-100%" }}
                                whileInView={{ x: 0 }}
                                transition={{ delay: 0.6, duration: 0.8 }}
                            />
                            <motion.p
                                className="text-gray-300 italic relative z-10"
                                animate={{ opacity: [0.7, 1, 0.7] }}
                                transition={{ duration: 3, repeat: Infinity }}
                            >
                                "I've successfully delivered 25+ projects including e-commerce platforms,
                                portfolio websites, and interactive dashboards using React, Next.js, and Node.js."
                            </motion.p>
                        </motion.div>

                        {/* Stats Row with 3D Flip Effect */}
                        <div className="flex flex-wrap gap-10 pt-4">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0, rotateY: 180 }}
                                    whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                                    transition={{ delay: 0.5 + index * 0.1, type: "spring" }}
                                    whileHover={{ y: -8, scale: 1.05 }}
                                    className="flex items-center gap-3 cursor-pointer group"
                                >
                                    <motion.div
                                        className="w-10 h-10 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm rounded-full flex items-center justify-center text-cyan-400 text-lg border border-cyan-500/30"
                                        whileHover={{ rotate: 360, scale: 1.2 }}
                                        transition={{ duration: 0.5 }}
                                        animate={{
                                            boxShadow: ["0px 0px 0px rgba(6, 182, 212, 0)", "0px 0px 15px rgba(6, 182, 212, 0.3)", "0px 0px 0px rgba(6, 182, 212, 0)"]
                                        }}
                                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                                    >
                                        {stat.icon}
                                    </motion.div>
                                    <div>
                                        <div className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">{stat.number}</div>
                                        <div className="text-xs text-gray-400 group-hover:text-cyan-400 transition-colors">{stat.label}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap gap-4 pt-4">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="group relative px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full text-sm font-semibold shadow-lg overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    View Projects
                                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </span>
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600"
                                    initial={{ x: "100%" }}
                                    whileHover={{ x: 0 }}
                                    transition={{ duration: 0.3 }}
                                />
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-45"
                                    animate={{ x: ["-100%", "200%"] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                            </motion.button>
                        </div>

                   
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Introduction;