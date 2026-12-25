import React from 'react';
import { motion } from 'framer-motion';
import {
    Download, Layers, Zap, Code2, Sparkles, TrendingUp,
    ShieldCheck, Users, ArrowDown
} from 'lucide-react';
import { useResume } from '../lib/resumeConfig';

const Hero = () => {
    const { resumeUrl, filename } = useResume();

    const openAiChat = (prompt) => {
        window.dispatchEvent(new CustomEvent('open-ai-chat', {
            detail: { prompt: prompt || "Why should we hire Aman as a Backend Engineer?" }
        }));
    };

    return (
        <div className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 sm:px-6 pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden">
            {/* Background Atmosphere */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/15 rounded-full blur-[140px] -z-10 animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/15 rounded-full blur-[140px] -z-10 animate-glow-pulse" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center max-w-4xl mx-auto w-full"
            >
                {/* Eyebrow Badge */}
                <div className="inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-[10px] sm:text-xs font-mono uppercase tracking-wider sm:tracking-widest mb-6 shadow-sm max-w-full">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
                    <span>High-Scale Fintech & Backend Systems Engineer</span>
                </div>

                <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold mb-5 sm:mb-6 tracking-tight leading-tight">
                    Hi, I'm <span className="text-gradient">Aman Kumar</span>
                </h1>

                <p className="text-base sm:text-lg md:text-xl text-foreground/75 max-w-2xl mx-auto mb-7 sm:mb-8 font-normal leading-relaxed">
                    Engineering high-frequency trading screeners, microservices, and AI-driven platforms.
                    Architected systems serving <span className="text-foreground font-semibold">10,000+ active users</span> with{' '}
                    <span className="text-emerald-400 font-semibold">99.9% uptime</span> and{' '}
                    <span className="text-primary font-semibold">30% lower API latency</span>.
                </p>

                {/* Tech Highlights Ribbon */}
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8">
                    <span className="px-3.5 py-1 glass rounded-full text-xs font-mono text-foreground/80 border border-border/40">
                        Java 11+ / Spring Boot
                    </span>
                    <span className="px-3.5 py-1 glass rounded-full text-xs font-mono text-foreground/80 border border-border/40">
                        Microservices & Redis
                    </span>
                    <span className="px-3.5 py-1 glass rounded-full text-xs font-mono text-foreground/80 border border-border/40">
                        Kafka Event Streams
                    </span>
                    <a
                        href="https://leetcode.com/u/AMAN9852/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1 glass rounded-full text-xs font-mono text-amber-400 border border-amber-400/30 hover:bg-amber-400/10 transition-colors flex items-center gap-1.5"
                    >
                        <Code2 size={13} /> LeetCode: AMAN9852
                    </a>
                </div>

                {/* Primary Actions */}
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-12">
                    <motion.a
                        href={resumeUrl}
                        download={filename}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 sm:px-8 py-3 sm:py-3.5 bg-primary hover:bg-primary/90 text-white rounded-full font-semibold transition-all shadow-lg shadow-primary/25 flex items-center gap-2 text-xs sm:text-sm"
                    >
                        <Download size={16} /> Download Resume
                    </motion.a>

                    {/* AI Chat Popup Trigger */}
                    <motion.button
                        onClick={() => openAiChat("Why should our team hire Aman as a Backend Engineer?")}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-5 sm:px-7 py-3 sm:py-3.5 bg-gradient-to-r from-primary/15 via-accent/20 to-primary/15 hover:from-primary/25 hover:to-accent/25 text-foreground border border-primary/40 rounded-full font-semibold transition-all flex items-center gap-2 text-xs sm:text-sm shadow-md shadow-primary/10"
                    >
                        <Sparkles size={16} className="text-primary animate-pulse shrink-0" /> Ask AI: Why Hire Aman?
                    </motion.button>

                    <motion.a
                        href="#system"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-5 sm:px-7 py-3 sm:py-3.5 glass hover:bg-surface-lighter rounded-full font-semibold transition-all flex items-center gap-2 text-xs sm:text-sm text-foreground/80"
                    >
                        <Layers size={16} className="text-accent shrink-0" /> System Architecture
                    </motion.a>

                    <motion.a
                        href="#contact"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-5 sm:px-7 py-3 sm:py-3.5 glass hover:bg-surface-lighter rounded-full font-semibold transition-all text-xs sm:text-sm text-foreground/80"
                    >
                        Contact Me
                    </motion.a>
                </div>

                {/* Quick Impact Highlights Card */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 max-w-3xl mx-auto text-left"
                >
                    <div className="glass-morphism p-3 sm:p-4 rounded-2xl border border-border/40 flex items-center gap-2 sm:gap-3 min-w-0">
                        <div className="p-2 sm:p-2.5 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20 shrink-0">
                            <Zap size={16} className="sm:w-[18px] sm:h-[18px]" />
                        </div>
                        <div className="min-w-0">
                            <div className="text-base sm:text-lg font-black text-foreground">30% ↓</div>
                            <div className="text-[10px] sm:text-[11px] text-foreground/50 leading-tight">API Response Latency</div>
                        </div>
                    </div>

                    <div className="glass-morphism p-3 sm:p-4 rounded-2xl border border-border/40 flex items-center gap-2 sm:gap-3 min-w-0">
                        <div className="p-2 sm:p-2.5 rounded-xl bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 shrink-0">
                            <TrendingUp size={16} className="sm:w-[18px] sm:h-[18px]" />
                        </div>
                        <div className="min-w-0">
                            <div className="text-base sm:text-lg font-black text-foreground">45% ↓</div>
                            <div className="text-[10px] sm:text-[11px] text-foreground/50 leading-tight">Database Query Load</div>
                        </div>
                    </div>

                    <div className="glass-morphism p-3 sm:p-4 rounded-2xl border border-border/40 flex items-center gap-2 sm:gap-3 min-w-0">
                        <div className="p-2 sm:p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20 shrink-0">
                            <Users size={16} className="sm:w-[18px] sm:h-[18px]" />
                        </div>
                        <div className="min-w-0">
                            <div className="text-base sm:text-lg font-black text-foreground">10K+</div>
                            <div className="text-[10px] sm:text-[11px] text-foreground/50 leading-tight">Concurrent Active Users</div>
                        </div>
                    </div>

                    <div className="glass-morphism p-3 sm:p-4 rounded-2xl border border-border/40 flex items-center gap-2 sm:gap-3 min-w-0">
                        <div className="p-2 sm:p-2.5 rounded-xl bg-purple-400/10 text-purple-400 border border-purple-400/20 shrink-0">
                            <ShieldCheck size={16} className="sm:w-[18px] sm:h-[18px]" />
                        </div>
                        <div className="min-w-0">
                            <div className="text-base sm:text-lg font-black text-foreground">99.9%</div>
                            <div className="text-[10px] sm:text-[11px] text-foreground/50 leading-tight">System Uptime Guarantee</div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="mt-14 text-foreground/40 flex items-center gap-2 text-xs font-mono animate-bounce"
            >
                <span>Scroll down for engineering journey & system metrics</span>
                <ArrowDown size={14} className="text-primary" />
            </motion.div>
        </div>
    );
};

export default Hero;
