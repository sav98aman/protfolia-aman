import React from 'react';
import { motion } from 'framer-motion';
import TypeWriterHeader from './TypeWriterHeader';
import {
    Database,
    Server,
    Cpu,
    Cloud,
    Code2,
    BarChart3,
    Layers,
    Zap
} from 'lucide-react';

const skillCategories = [
    {
        title: "Backend Development",
        icon: <Server className="text-primary" />,
        skills: ["Java 8/11+", "Spring Boot", "Microservices", "Node.js", "Python", "C++"]
    },
    {
        title: "Databases & Caching",
        icon: <Database className="text-accent" />,
        skills: ["MySQL", "Postgres", "Redis", "MongoDB", "NoSQL", "SQL Tuning"]
    },
    {
        title: "Infrastructure & Tools",
        icon: <Cloud className="text-secondary" />,
        skills: ["Kubernetes (K8s)", "Docker", "AWS", "Kafka", "Prometheus", "Grafana", "ELK Stack"]
    },
    {
        title: "Core Engineering & DSA",
        icon: <Cpu className="text-emerald-500" />,
        skills: ["System Design", "Event-Driven Arch", "DSA (LeetCode: AMAN9852)", "API Gateways", "Concurrency & Low-Latency", "REST/WebSockets"]
    }
];

const Skills = () => {
    return (
        <section id="skills" className="py-16 sm:py-24 px-4 sm:px-6 bg-surface/20">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12 sm:mb-16">
                    <TypeWriterHeader
                        text="Technical Arsenal"
                        className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4"
                    />
                    <p className="text-foreground/40 text-sm sm:text-base max-w-xl mx-auto">
                        A comprehensive stack focused on building resilient, high-volume fintech systems.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {skillCategories.map((cat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="glass p-5 sm:p-8 rounded-2xl border border-border/50 hover:border-primary/40 transition-all group"
                        >
                            <div className="mb-6 p-3 bg-surface rounded-xl w-fit group-hover:scale-110 transition-transform">
                                {cat.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-4">{cat.title}</h3>
                            <div className="flex flex-wrap gap-2">
                                {cat.skills.map((skill, i) => (
                                    <span key={i} className="text-xs text-foreground/50 bg-background/50 px-2 py-1 rounded border border-border/30">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
