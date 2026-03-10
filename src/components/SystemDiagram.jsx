import React from 'react';
import { motion } from 'framer-motion';
import { Database, Server, Zap, MessageSquare, Globe } from 'lucide-react';

const SystemDiagram = () => {
    return (
        <section className="py-24 px-6 bg-background relative overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Backend <span className="text-gradient">Architecture</span>
                    </h2>
                    <p className="text-foreground/40 max-w-xl mx-auto">
                        A visual representation of how I design resilient and scalable fintech systems.
                    </p>
                </motion.div>

                <div className="relative min-h-[400px] flex items-center justify-center">
                    {/* Central Service: Spring Boot API */}
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        className="z-10 relative"
                    >
                        <div className="glass p-8 rounded-3xl border-2 border-primary/50 shadow-2xl shadow-primary/20">
                            <Server size={48} className="text-primary mb-2 mx-auto" />
                            <div className="text-center">
                                <span className="text-sm font-bold block">Spring Boot</span>
                                <span className="text-[10px] text-foreground/40 uppercase tracking-tighter">Microservices</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Connected Services */}
                    {[
                        { icon: <Database size={24} />, label: "MySQL", pos: "-translate-x-48 -translate-y-24", color: "text-blue-400" },
                        { icon: <Zap size={24} />, label: "Redis", pos: "translate-x-48 -translate-y-24", color: "text-red-400" },
                        { icon: <MessageSquare size={24} />, label: "Kafka", pos: "-translate-x-48 translate-y-24", color: "text-orange-400" },
                        { icon: <Globe size={24} />, label: "External APIs", pos: "translate-x-48 translate-y-24", color: "text-emerald-400" }
                    ].map((node, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.5 + i * 0.1 }}
                            className={`absolute p-4 glass rounded-2xl border border-border/50 flex flex-col items-center gap-1 ${node.pos}`}
                        >
                            <div className={node.color}>{node.icon}</div>
                            <span className="text-[10px] font-bold">{node.label}</span>

                            {/* Connection Line & Particle */}
                            <div className="absolute top-1/2 left-1/2 -z-10 w-48 h-px bg-gradient-to-r from-border/0 via-border to-border/0 -translate-x-1/2 rotate-45" />
                        </motion.div>
                    ))}

                    {/* Animated Particles (Flowing towards central service) */}
                    <div className="absolute inset-0 flex items-center justify-center -z-0">
                        <motion.div
                            animate={{
                                x: [-200, 0],
                                y: [-100, 0],
                                opacity: [0, 1, 0]
                            }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            className="w-2 h-2 rounded-full bg-primary/40 blur-sm"
                        />
                        <motion.div
                            animate={{
                                x: [200, 0],
                                y: [-100, 0],
                                opacity: [0, 1, 0]
                            }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "linear", delay: 0.5 }}
                            className="w-2 h-2 rounded-full bg-accent/40 blur-sm"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
                    <div className="p-6 glass rounded-2xl border-l-4 border-primary">
                        <h4 className="font-bold mb-2">High Availability</h4>
                        <p className="text-xs text-foreground/50 leading-relaxed">Deployed with 99.9% uptime using AWS, Prometheus, and Grafana monitoring.</p>
                    </div>
                    <div className="p-6 glass rounded-2xl border-l-4 border-accent">
                        <h4 className="font-bold mb-2">Scalability</h4>
                        <p className="text-xs text-foreground/50 leading-relaxed">System designed to handle 50,000+ monthly API calls with seamless horizontal scaling.</p>
                    </div>
                    <div className="p-6 glass rounded-2xl border-l-4 border-emerald-500">
                        <h4 className="font-bold mb-2">Performance</h4>
                        <p className="text-xs text-foreground/50 leading-relaxed">Integrated Redis caching and Kafka message queues for sub-100ms response times.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SystemDiagram;
