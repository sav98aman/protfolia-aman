import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'Experience', href: '#experience' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Investors', href: '#investors' },
        { name: 'Contact', href: '#contact' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6">
                <div className={`glass-morphism rounded-full px-8 py-3 flex items-center justify-between border-border/20 backdrop-blur-xl transition-all ${scrolled ? 'shadow-2xl shadow-primary/10' : ''
                    }`}>
                    <div className="flex items-center gap-2 text-primary">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-primary/30">
                            A
                        </div>
                        <span className="hidden sm:block font-bold tracking-tight text-foreground/90">
                            Aman.dev
                        </span>
                    </div>

                    <div className="flex items-center gap-4 sm:gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-[10px] sm:text-sm font-medium text-foreground/60 hover:text-primary transition-colors relative group"
                            >
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
                            </a>
                        ))}
                    </div>

                    <div className="hidden md:block">
                        <a
                            href="/Aman-kumar-Resume.pdf"
                            download
                            className="px-5 py-2 bg-foreground text-background rounded-full text-xs font-bold hover:scale-105 transition-transform active:scale-95 inline-block"
                        >
                            RESUME
                        </a>
                    </div>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
