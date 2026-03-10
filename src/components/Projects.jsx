import React from 'react';
import { motion } from 'framer-motion';
import TypeWriterHeader from './TypeWriterHeader';
import { Github, ExternalLink, Code2, Globe, Zap } from 'lucide-react';

const projects = [
    {
        title: "Live GMP - IPO Platform",
        category: "Ownership / Product",
        image: "/livegmp-logo.png",
        description: "Founder & Architect of a real-time IPO Grey Market Premium tracking platform. Managed full-cycle development and market data orchestration.",
        tags: ["Next.js", "SEO", "System Design", "Fintech"],
        stats: ["Owner/Founder", "Live Tracker", "SEO Focused"],
        links: { github: "https://github.com/sav98aman", live: "https://livegmp.com/" }
    },
    {
        title: "Intraday Trading & Screener",
        category: "Fintech / Backend",
        image: "https://dev.equitypicker.com/assets/images/new_logo.svg",
        description: "Real-time intraday screener for FUT/OPT. Includes technical & fundamental analysis, chart patterns, and backtesting engine.",
        tags: ["Java", "Spring Boot", "Redis", "WebSocket", "Technical Analysis"],
        stats: ["10k+ Users", "Custom Grammar", "Real-time Alerts"],
        links: { github: "https://github.com/sav98aman", live: "https://intradayscreener.com/stock-market-today" }
    },
    {
        title: "AI Chatbot & Portfolio Analysis",
        category: "AI / RAG",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
        description: "Advanced RAG-based financial chatbot with OpenAI integration. Features AI-powered portfolio analysis and intent recognition.",
        tags: ["Spring Boot", "OpenAI", "RAG", "Vector DB", "ELK"],
        stats: ["85% Accuracy", "Portfolio Insight", "70% Speed ↑"],
        links: { github: "https://github.com/sav98aman", live: "#" }
    },
    {
        title: "Blinkx - JM Financial",
        category: "Mobile Ops / Backend",
        image: "https://blinkx.in/media/footer-logo.svg",
        description: "Backend architecture for mobile trading insights and seamless multi-broker integration.",
        tags: ["Microservices", "Hibernate", "MySQL", "Swagger"],
        stats: ["Secure Auth", "Order Mgmt", "Multi-Broker"],
        links: { github: "https://github.com/sav98aman", live: "https://blinkx.in/" }
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                    >
                        <TypeWriterHeader
                            text="Featured Projects"
                            className="text-4xl md:text-5xl font-extrabold mb-4"
                        />
                        <p className="text-foreground/40 max-w-xl">
                            Selected works focusing on high-scale systems and intelligent financial solutions.
                        </p>
                    </motion.div>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-2 glass rounded-full text-sm font-medium hover:bg-surface-lighter transition-colors flex items-center gap-2"
                    >
                        <Github size={18} /> View GitHub
                    </motion.button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="group glass rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500"
                        >
                            {/* Project Image */}
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    loading="lazy"
                                    decodings="async"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
                                <div className="absolute bottom-4 left-4">
                                    <span className="px-3 py-1 bg-primary/20 backdrop-blur-md border border-primary/30 rounded-full text-[10px] font-bold uppercase tracking-wider text-primary">
                                        {project.category}
                                    </span>
                                </div>
                            </div>

                            {/* Project Content */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-foreground/50 text-sm mb-6 line-clamp-2">
                                    {project.description}
                                </p>

                                {/* Growth Stats */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.stats.map((stat, i) => (
                                        <div key={i} className="flex items-center gap-1.5 px-2 py-1 bg-emerald-500/5 rounded border border-emerald-500/10 text-[10px] text-emerald-500 font-medium">
                                            <Zap size={10} /> {stat}
                                        </div>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/30">
                                    <div className="flex gap-2">
                                        {project.tags.slice(0, 3).map((tag, i) => (
                                            <span key={i} className="text-[10px] text-foreground/30">{tag}</span>
                                        ))}
                                    </div>
                                    <div className="flex gap-3">
                                        <motion.a whileHover={{ y: -2 }} href={project.links.github} className="text-foreground/40 hover:text-foreground">
                                            <Github size={18} />
                                        </motion.a>
                                        <motion.a whileHover={{ y: -2 }} href={project.links.live} className="text-foreground/40 hover:text-primary">
                                            <ExternalLink size={18} />
                                        </motion.a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
