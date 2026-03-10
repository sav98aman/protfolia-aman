import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, MessageSquare, Send } from 'lucide-react';
import TypeWriterHeader from './TypeWriterHeader';

const Contact = () => {
    const contactLinks = [
        {
            name: 'Email',
            icon: <Mail className="text-primary" />,
            value: 'aman.kum.verma98@gmail.com',
            href: 'mailto:aman.kum.verma98@gmail.com'
        },
        {
            name: 'LinkedIn',
            icon: <Linkedin className="text-secondary" />,
            value: 'aman-kumar',
            href: 'https://www.linkedin.com/in/aman-kumar-201b3016b/'
        },
        {
            name: 'GitHub',
            icon: <Github className="text-foreground" />,
            value: 'sav98aman',
            href: 'https://github.com/sav98aman'
        }
    ];

    return (
        <section id="contact" className="py-24 px-6 relative overflow-hidden bg-surface/10">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />

            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <TypeWriterHeader text="Let's Connect" className="text-4xl md:text-5xl font-extrabold mb-6" />
                        <p className="text-foreground/60 text-lg mb-12 max-w-lg leading-relaxed">
                            I'm always open to discussing new opportunities, technical architecture, or how to build high-performance fintech systems. Reach out directly and I'll get back to you within 24 hours.
                        </p>

                        <div className="space-y-6">
                            {contactLinks.map((link, i) => (
                                <motion.a
                                    key={i}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ x: 10 }}
                                    className="flex items-center gap-6 group"
                                >
                                    <div className="p-4 bg-surface rounded-2xl border border-border/50 group-hover:border-primary/50 transition-colors shadow-lg">
                                        {link.icon}
                                    </div>
                                    <div>
                                        <div className="text-xs font-mono text-foreground/30 uppercase tracking-widest mb-1">{link.name}</div>
                                        <div className="text-lg font-bold text-foreground/80 group-hover:text-primary transition-colors">{link.value}</div>
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-[2rem] blur-2xl" />
                        <div className="relative glass-morphism rounded-3xl p-8 md:p-12 border border-border/10 shadow-2xl">
                            <div className="mb-8">
                                <h3 className="text-2xl font-bold mb-2">Direct Message</h3>
                                <p className="text-foreground/40 text-sm">Send a message and I'll receive it in my inbox instantly.</p>
                            </div>

                            <div className="space-y-6">
                                <a
                                    href="mailto:aman.kum.verma98@gmail.com?subject=Portfolio%20Inquiry&body=Hi%20Aman,"
                                    className="w-full py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-primary/20 group"
                                >
                                    <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    Send Fast Email
                                </a>

                                <div className="text-center py-4 text-foreground/20 font-mono text-xs">
                                    ——  OR CONNECT VIA SOCIALS  ——
                                </div>

                                <div className="flex gap-4">
                                    <a href="https://www.linkedin.com/in/aman-kumar-201b3016b/" className="flex-1 py-3 bg-surface border border-border/50 rounded-xl flex items-center justify-center gap-2 text-foreground/60 hover:text-secondary hover:border-secondary/30 transition-all font-bold text-sm">
                                        <Linkedin size={18} /> LinkedIn
                                    </a>
                                    <a href="https://github.com/sav98aman" target="_blank" rel="noopener noreferrer" className="flex-1 py-3 bg-surface border border-border/50 rounded-xl flex items-center justify-center gap-2 text-foreground/60 hover:text-foreground hover:border-foreground/30 transition-all font-bold text-sm">
                                        <Github size={18} /> GitHub
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
