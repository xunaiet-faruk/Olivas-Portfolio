"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FaGithub,
    FaLinkedin,
    FaTwitter,
    FaInstagram,
    FaEnvelope,
    FaDownload,
    FaArrowRight,
    FaCode,
    FaLaptopCode,
    FaUsers,
    FaStar,
    FaHeart
} from 'react-icons/fa';
import { MdOutlineKeyboardDoubleArrowDown } from 'react-icons/md';

const Banner = () => {
    const [textIndex, setTextIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    const roles = [
        "Creative Developer",
        "UI/UX Designer",
        "React Expert",
        "Problem Solver"
    ];

    // Auto text change effect
    useEffect(() => {
        const currentRole = roles[textIndex];

        if (isDeleting) {
            if (displayText === '') {
                setIsDeleting(false);
                setTextIndex((prev) => (prev + 1) % roles.length);
            } else {
                const timeout = setTimeout(() => {
                    setDisplayText(displayText.slice(0, -1));
                }, 100);
                return () => clearTimeout(timeout);
            }
        } else {
            if (displayText === currentRole) {
                const timeout = setTimeout(() => {
                    setIsDeleting(true);
                }, 2000);
                return () => clearTimeout(timeout);
            } else {
                const timeout = setTimeout(() => {
                    setDisplayText(currentRole.slice(0, displayText.length + 1));
                }, 150);
                return () => clearTimeout(timeout);
            }
        }
    }, [displayText, isDeleting, textIndex, roles]);

    const socialLinks = [
        { icon: <FaGithub />, url: 'https://github.com/', label: 'GitHub' },
        { icon: <FaLinkedin />, url: 'https://linkedin.com/', label: 'LinkedIn' },
        { icon: <FaTwitter />, url: 'https://twitter.com/', label: 'Twitter' },
        { icon: <FaInstagram />, url: 'https://instagram.com/', label: 'Instagram' },
        { icon: <FaEnvelope />, url: 'mailto:hello@example.com', label: 'Email' }
    ];

    const services = [
        { icon: <FaCode />, name: 'Web Development', delay: 0.2 },
        { icon: <FaLaptopCode />, name: 'UI/UX Design', delay: 0.3 },
        { icon: <FaUsers />, name: 'Consultation', delay: 0.4 }
    ];

    return (
        <section className="relative container mx-auto overflow-hidden ">

       

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 min-h-screen py-12 md:py-20">

                    {/* Left Side Content - Increased Width */}
                    <motion.div
                        className="w-full lg:w-[55%] xl:w-[60%] text-center lg:text-left"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        {/* Welcome Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
                        >
                            <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                            >
                                <FaHeart className="text-red-400 text-xs" />
                            </motion.div>
                            <span className="text-sm text-gray-300">Welcome to my portfolio</span>
                        </motion.div>

                        {/* Name with Gradient */}
                        <motion.h1
                            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                        >
                            <span className="bg-gradient-to-r from-gray-100 via-gray-300 to-gray-400 bg-clip-text text-transparent">
                                Sarah
                            </span>
                            <br />
                            <span className="bg-gradient-to-r from-gray-400 via-gray-300 to-gray-100 bg-clip-text text-transparent">
                                Johnson
                            </span>
                        </motion.h1>

                        {/* Animated Title - Auto Changing Text */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="mb-6"
                        >
                            <div className="flex items-center gap-3 justify-center lg:justify-start flex-wrap">
                                <FaStar className="text-yellow-500 text-2xl" />
                                <div className="flex items-center gap-2">
                                    <span className="text-2xl sm:text-3xl text-gray-300">I'm a</span>
                                    <div className="relative">
                                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent min-w-[200px] text-left">
                                            {displayText}
                                            <span className="absolute top-0 right-[-10px] w-1 h-full bg-cyan-400 animate-pulse"></span>
                                        </h2>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Description - Full Width */}
                        <motion.p
                            className="text-gray-400 text-lg leading-relaxed w-full mb-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            Crafting beautiful digital experiences with modern web technologies.
                            I turn ideas into reality through clean code and creative design.
                            With 5+ years of experience in full-stack development,
                            I create solutions that are both functional and visually stunning.
                        </motion.p>

                        {/* Services */}
                        <motion.div
                            className="flex flex-wrap gap-4 justify-center lg:justify-start mb-10"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                        >
                            {services.map((service, index) => (
                                <motion.div
                                    key={index}
                                    className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-5 py-2.5 rounded-full"
                                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                                >
                                    <span className="text-cyan-400 text-lg">{service.icon}</span>
                                    <span className="text-gray-300 text-sm font-medium">{service.name}</span>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Buttons */}
                        <motion.div
                            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 }}
                        >
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="group px-8 py-3.5 bg-gradient-to-r from-gray-700 to-gray-600 rounded-full relative overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center gap-2 text-white font-semibold">
                                    <FaDownload /> Download Resume
                                </span>
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-gray-600 to-gray-500"
                                    initial={{ x: "100%" }}
                                    whileHover={{ x: 0 }}
                                    transition={{ duration: 0.3 }}
                                />
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="group px-8 py-3.5 bg-transparent border-2 border-gray-600 rounded-full text-gray-300 font-semibold hover:border-gray-400 hover:text-white transition-all duration-300 flex items-center gap-2 justify-center"
                            >
                                View Projects <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </motion.button>
                        </motion.div>

                        {/* Social Links */}
                        <motion.div
                            className="flex gap-3 justify-center lg:justify-start"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                        >
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-11 h-11 flex items-center justify-center bg-white/5 backdrop-blur-sm rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300 text-xl"
                                    whileHover={{ y: -3, scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.9 + index * 0.05 }}
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right Side - Profile Image */}
                    <motion.div
                        className="w-full lg:w-[45%] xl:w-[40%] flex justify-center items-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="relative">
                            {/* Rotating Border */}
                            <motion.div
                                className="absolute -inset-4 rounded-full border-2 border-dashed border-gray-600"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                            />

                            {/* Second Rotating Border */}
                            <motion.div
                                className="absolute -inset-8 rounded-full border border-gray-700"
                                animate={{ rotate: -360 }}
                                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                            />

                            {/* Image Container */}
                            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden bg-gradient-to-br from-gray-700 to-gray-800 p-1">
                                <div className="w-full h-full rounded-full overflow-hidden">
                                    <img
                                        src="banner.avif"
                                        alt="Sarah Johnson"
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent rounded-full" />
                            </div>

                            {/* Floating Badges */}
                            <motion.div
                                className="absolute -top-4 -right-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg"
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                ✨ Available
                            </motion.div>

                            <motion.div
                                className="absolute -bottom-4 -left-4 bg-gradient-to-r from-gray-100 via-gray-300 to-gray-400 text-black px-4 py-2 rounded-full text-sm font-semibold shadow-lg"
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                            >
                                🚀 5+ Years
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll Down Indicator */}
                <motion.div
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-xs text-gray-500">Scroll Down</span>
                        <MdOutlineKeyboardDoubleArrowDown className="text-gray-400 text-xl" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Banner;