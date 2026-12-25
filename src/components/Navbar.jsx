import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Download, Menu, X } from 'lucide-react';
import { useResume } from '../lib/resumeConfig';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { resumeUrl, filename } = useResume();

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'Experience', href: '#experience' },
        { name: 'System Design', href: '#system' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on resize to desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setMobileMenuOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-3' : 'py-5'}`}
        >
            <div className="max-w-7xl mx-auto px-3 sm:px-6">
                <div className={`glass-morphism rounded-full px-3.5 sm:px-8 py-2.5 sm:py-3 flex items-center justify-between border-border/30 backdrop-blur-xl transition-all ${scrolled ? 'shadow-2xl shadow-primary/10' : ''
                    }`}>
                    {/* Brand */}
                    <a href="#" className="flex items-center gap-2 sm:gap-2.5 text-primary group shrink-0">
                        <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center font-bold text-white shadow-md shadow-primary/30 group-hover:scale-105 transition-transform">
                            A
                        </div>
                        <span className="font-bold tracking-tight text-foreground/90 font-mono text-xs sm:text-sm">
                            aman<span className="text-primary">.dev</span>
                        </span>
                    </a>

                    {/* Desktop Navigation Links */}
                    <div className="hidden md:flex items-center gap-5 lg:gap-7">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-xs lg:text-sm font-medium text-foreground/70 hover:text-primary transition-colors relative group py-1"
                            >
                                {link.name}
                                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
                            </a>
                        ))}
                    </div>

                    {/* Right side CTAs */}
                    <div className="flex items-center gap-2 sm:gap-3">
                        <a
                            href="https://leetcode.com/u/AMAN9852/"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Aman's LeetCode Profile"
                            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono text-amber-400/90 hover:text-amber-400 glass hover:bg-surface-lighter transition-all border border-amber-400/20"
                        >
                            <Code2 size={13} /> LeetCode
                        </a>

                        <a
                            href={resumeUrl}
                            download={filename}
                            className="px-3.5 sm:px-5 py-1.5 sm:py-2 bg-foreground text-background rounded-full text-xs font-bold hover:scale-105 transition-transform active:scale-95 inline-flex items-center gap-1.5 shadow-sm"
                        >
                            <Download size={12} className="hidden sm:inline" /> RESUME
                        </a>

                        {/* Mobile Hamburger Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle navigation menu"
                            className="md:hidden p-2 rounded-xl text-foreground/70 hover:text-foreground hover:bg-surface-lighter transition-colors"
                        >
                            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Dropdown Menu */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                            className="md:hidden mt-2 p-3 glass-morphism rounded-3xl border border-border/50 shadow-2xl backdrop-blur-2xl space-y-1"
                        >
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block px-4 py-2.5 rounded-2xl text-sm font-medium text-foreground/80 hover:text-primary hover:bg-surface-lighter transition-all"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <a
                                href="https://leetcode.com/u/AMAN9852/"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-medium text-amber-400 hover:bg-amber-400/10 transition-all font-mono"
                            >
                                <Code2 size={15} /> LeetCode: AMAN9852
                            </a>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.nav>
    );
};

export default Navbar;
