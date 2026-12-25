import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ExternalLink } from 'lucide-react';
import TypeWriterHeader from './TypeWriterHeader';

const experiences = [
    {
        company: "Accenture Solutions Pvt Ltd",
        role: "Software Engineer",
        period: "03/2026 – Present",
        location: "Bengaluru, India",
        url: "https://www.accenture.com/",
        description: "Engineering resilient, enterprise-scale backend microservices and core banking integrations for the AIB (Allied Irish Banks) digital banking project.",
        highlights: [
            "Architected and deployed secure, high-throughput microservices for AIB Banking operations.",
            "Designed event-driven transaction streaming pipelines using Spring Boot and Apache Kafka.",
            "Engineered distributed caching with Redis and database query tuning for mission-critical banking workloads.",
            "Enforced strict financial compliance, data encryption standards, and automated CI/CD deployment pipelines."
        ],
        tech: ["Java 11+", "Spring Boot", "Microservices", "AIB Banking APIs", "Kafka", "Kubernetes (K8s)", "Docker", "PostgreSQL", "Redis", "AWS / Cloud"]
    },
    {
        company: "Investobull Fintech Pvt Ltd",
        role: "Software Developer",
        period: "03/2023 – 02/2026",
        location: "Hyderabad",
        url: "https://investobull.com/",
        description: "Developing and maintaining scalable backend systems for intraday trading, technical analysis, and AI-powered fintech solutions.",
        highlights: [
            "Built Intraday Screener supporting FUT & OPT, Technical Analysis, Fundamental, and Chart Patterns.",
            "Developed advanced Backtesting engine and Screener with custom Grammar support.",
            "Engineered an AI-powered Financial Chatbot (RAG) and Portfolio AI Analysis tool.",
            "Implemented robust monitoring with Prometheus + Grafana and ELK stack for high-volume systems (10k+ users).",
            "Refactored backend architecture with Redis caching, reducing API response times by 30%."
        ],
        tech: ["Java", "Python", "FastAPI", "Spring Boot", "MySQL", "Redis", "Kafka", "Kubernetes (K8s)", "Docker", "Prometheus", "Grafana", "OpenAI", "ELK"]
    },
    {
        company: "JM Financial (Blinkx) – Investobull Fintech Pvt Ltd",
        role: "Backend Developer",
        period: "06/2023 – 12/2023",
        location: "Hyderabad",
        url: "https://blinkx.in/",
        description: "Developed backend services for Blinkx, a mobile trading platform for call options and technical analysis.",
        highlights: [
            "Designed and developed user and marketplace services using Microservices.",
            "Implemented seamless integration with multiple brokers.",
            "Conducted performance tuning and optimized database interactions."
        ],
        tech: ["Java", "Spring Boot", "Microservices", "Hibernate", "MySQL", "Swagger"]
    }
];

const Experience = () => {
    return (
        <section id="experience" className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-12 sm:mb-16"
                >
                    <TypeWriterHeader
                        text="Professional Experience"
                        className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4"
                    />
                    <p className="text-foreground/60 text-base sm:text-lg max-w-2xl">
                        Building high-performance fintech solutions and scalable backend architectures.
                    </p>
                </motion.div>

                <div className="space-y-8 sm:space-y-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="glass-morphism rounded-2xl p-5 sm:p-6 md:p-10 relative group hover:border-primary/30 transition-all duration-500"
                        >
                            {/* Background Glow on Hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl -z-10" />

                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start sm:items-center gap-3 mb-2">
                                        <div className="p-2 bg-primary/10 rounded-lg text-primary shrink-0">
                                            <Briefcase size={20} />
                                        </div>
                                        <h3 className="text-xl sm:text-2xl font-bold leading-snug">{exp.company}</h3>
                                    </div>

                                    <div className="flex flex-wrap gap-4 text-foreground/40 text-sm mb-6">
                                        <span className="flex items-center gap-1.5">
                                            <Calendar size={14} /> {exp.period}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <MapPin size={14} /> {exp.location}
                                        </span>
                                    </div>

                                    <p className="text-foreground/80 mb-6 leading-relaxed">
                                        {exp.description}
                                    </p>

                                    <ul className="space-y-3 mb-8">
                                        {exp.highlights.map((item, i) => (
                                            <li key={i} className="flex items-start gap-3 text-foreground/60">
                                                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {exp.tech.map((t, i) => (
                                            <span key={i} className="px-3 py-1 bg-surface-lighter/50 border border-border rounded-full text-xs text-foreground/70">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {exp.url && (
                                    <a href={exp.url} target="_blank" rel="noopener noreferrer">
                                        <motion.div
                                            whileHover={{ scale: 1.1, rotate: 5 }}
                                            className="hidden md:flex flex-col items-center justify-center p-4 rounded-xl border border-border bg-surface/50 group-hover:border-primary/50 transition-colors"
                                        >
                                            <div className="text-primary mb-2">
                                                <ExternalLink size={24} />
                                            </div>
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/30">Details</span>
                                        </motion.div>
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
