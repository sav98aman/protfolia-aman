import React from 'react';
import { motion } from 'framer-motion';
import Terminal from './Terminal';

const Hero = () => {
    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
            {/* Background Particles/Glow */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] -z-10 animate-glow-pulse" />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="text-center mb-12"
            >
                <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
                    Hi, I'm <span className="text-gradient">Aman Kumar</span>
                </h1>
                <p className="text-xl md:text-2xl text-foreground/60 max-w-2xl mx-auto mb-8 font-medium">
                    Software Developer specialized in <span className="text-foreground">Fintech</span>,
                    <span className="text-foreground"> Scalable APIs</span>, and
                    <span className="text-foreground"> AI-Driven Solutions</span>.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4">
                    <motion.a
                        href="/Aman-kumar-Resume.pdf"
                        download
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3 bg-primary hover:bg-primary/90 text-white rounded-full font-semibold transition-all shadow-lg shadow-primary/25 inline-block"
                    >
                        Download Resume
                    </motion.a>
                    <motion.a
                        href="#contact"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3 glass hover:bg-surface-lighter rounded-full font-semibold transition-all inline-block"
                    >
                        Contact Me
                    </motion.a>
                </div>
            </motion.div>

            {/* Interactive Terminal Section */}
            <Terminal />

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.4 }}
                className="mt-12 text-foreground/40 flex items-center gap-2 text-sm animate-bounce"
            >
                <span>Scroll down for my experience</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </motion.div>
        </div>
    );
};

export default Hero;
