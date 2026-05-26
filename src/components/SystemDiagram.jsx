import React from 'react';
import { motion } from 'framer-motion';
import {
    Database, Server, Zap, MessageSquare, Globe,
    Cloud, Activity, BarChart2, Layers, Cpu, Shield, Bot
} from 'lucide-react';

const fade = (delay = 0) => ({
    initial: { opacity: 0, scale: 0.8 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true },
    transition: { delay, type: 'spring', stiffness: 180 },
});

const Node = ({ icon, label, sub, color, ring, large }) => (
    <div className={`
        glass flex flex-col items-center gap-1.5 rounded-2xl border
        ${ring} ${large ? 'p-6 min-w-[110px]' : 'p-3 min-w-[80px]'}
        relative overflow-hidden
    `}>
        {large && (
            <div className="absolute inset-0 rounded-2xl border border-primary/20 animate-ping opacity-20 pointer-events-none" />
        )}
        <div style={{ color }}>{icon}</div>
        <span className={`font-bold text-center leading-tight ${large ? 'text-sm' : 'text-[10px]'}`}>{label}</span>
        <span className="text-[8px] text-foreground/35 text-center leading-tight uppercase tracking-wide">{sub}</span>
    </div>
);

const Col = ({ label, children, center }) => (
    <div className={`flex flex-col items-center gap-3 ${center ? 'justify-center' : 'justify-between'} h-full`}>
        {children}
        <span className="text-[9px] text-foreground/20 uppercase tracking-widest font-mono mt-2">{label}</span>
    </div>
);

const Arrow = () => (
    <div className="flex items-center self-center mb-6">
        <div className="w-8 md:w-14 h-px bg-gradient-to-r from-primary/20 via-accent/50 to-primary/20" />
        <div className="border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-6 border-l-accent/50 ml-0.5" style={{ borderLeftWidth: 6 }} />
    </div>
);

const SystemDiagram = () => {
    return (
        <section className="py-24 px-6 bg-background relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Backend <span className="text-gradient">Architecture</span>
                    </h2>
                    <p className="text-foreground/40 max-w-xl mx-auto">
                        A visual representation of how I design resilient and scalable fintech systems.
                    </p>
                </motion.div>

                {/* Diagram — 5 columns */}
                <div className="flex items-center justify-center gap-0" style={{ minHeight: 420 }}>

                    {/* Col 1 — Clients */}
                    <motion.div {...fade(0.1)} className="flex flex-col items-center gap-6 justify-center h-full self-center">
                        <Node icon={<Globe size={18} />}  label="Browser"    sub="Client" color="#3b82f6" ring="border-blue-500/40" />
                        <Node icon={<Cpu size={18} />}    label="Mobile App" sub="Client" color="#06b6d4" ring="border-cyan-500/40" />
                        <span className="text-[9px] text-foreground/20 uppercase tracking-widest font-mono mt-1">Clients</span>
                    </motion.div>

                    <Arrow />

                    {/* Col 2 — Gateway */}
                    <motion.div {...fade(0.2)} className="flex flex-col items-center gap-2 justify-center self-center">
                        <Node icon={<Shield size={18} />} label="API Gateway" sub="Load Balancer" color="#8b5cf6" ring="border-violet-500/40" />
                        <span className="text-[9px] text-foreground/20 uppercase tracking-widest font-mono mt-1">Gateway</span>
                    </motion.div>

                    <Arrow />

                    {/* Col 3 — Spring Boot (center) */}
                    <motion.div {...fade(0.3)} className="flex flex-col items-center gap-2 justify-center self-center">
                        <div className="glass flex flex-col items-center gap-2 rounded-3xl border-2 border-primary/60 p-6 min-w-[120px] shadow-2xl shadow-primary/20 relative">
                            <div className="absolute -inset-2 rounded-3xl border border-primary/15 animate-ping opacity-25 pointer-events-none" />
                            <Server size={36} className="text-primary" />
                            <span className="text-sm font-bold">Spring Boot</span>
                            <span className="text-[9px] text-foreground/40 uppercase tracking-widest">Microservices</span>
                        </div>
                        <span className="text-[9px] text-foreground/20 uppercase tracking-widest font-mono mt-1">Core API</span>
                    </motion.div>

                    <Arrow />

                    {/* Col 4 — Data Layer */}
                    <motion.div className="flex flex-col items-center gap-3 justify-center self-center">
                        {[
                            { icon: <Database size={16} />, label: 'MySQL',   sub: 'Primary DB',     color: '#3b82f6', ring: 'border-blue-500/40',    delay: 0.35 },
                            { icon: <Zap size={16} />,      label: 'Redis',   sub: 'Cache',          color: '#ef4444', ring: 'border-red-500/40',     delay: 0.40 },
                            { icon: <Layers size={16} />,   label: 'MongoDB', sub: 'NoSQL',          color: '#22c55e', ring: 'border-emerald-500/40', delay: 0.45 },
                            { icon: <MessageSquare size={16} />, label: 'Kafka', sub: 'Message Queue', color: '#f97316', ring: 'border-orange-500/40', delay: 0.50 },
                        ].map((n, i) => (
                            <motion.div key={i} {...fade(n.delay)}>
                                <Node {...n} />
                            </motion.div>
                        ))}
                        <span className="text-[9px] text-foreground/20 uppercase tracking-widest font-mono mt-1">Data Layer</span>
                    </motion.div>

                    <Arrow />

                    {/* Col 5 — Infra / AI */}
                    <motion.div className="flex flex-col items-center gap-3 justify-center self-center">
                        {[
                            { icon: <Cloud size={16} />,      label: 'AWS',        sub: 'Cloud Infra',  color: '#f59e0b', ring: 'border-amber-500/40',  delay: 0.55 },
                            { icon: <Activity size={16} />,   label: 'Prometheus', sub: 'Metrics',      color: '#ef4444', ring: 'border-red-400/40',     delay: 0.60 },
                            { icon: <BarChart2 size={16} />,  label: 'Grafana',    sub: 'Dashboards',   color: '#f97316', ring: 'border-orange-400/40',  delay: 0.65 },
                            { icon: <Bot size={16} />,        label: 'OpenAI',     sub: 'AI / RAG',     color: '#06b6d4', ring: 'border-cyan-500/40',    delay: 0.70 },
                        ].map((n, i) => (
                            <motion.div key={i} {...fade(n.delay)}>
                                <Node {...n} />
                            </motion.div>
                        ))}
                        <span className="text-[9px] text-foreground/20 uppercase tracking-widest font-mono mt-1">Infra / AI</span>
                    </motion.div>

                </div>

                {/* Stats cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
                    {[
                        { color: 'border-primary',     title: 'High Availability', body: '99.9% uptime with AWS, Prometheus alerting, and Grafana dashboards for real-time visibility.' },
                        { color: 'border-accent',      title: 'Scalability',       body: 'Event-driven Kafka pipelines and horizontal microservice scaling handling 50K+ monthly API calls.' },
                        { color: 'border-emerald-500', title: 'AI-Augmented',      body: 'OpenAI RAG integration with Redis caching delivering sub-100ms AI-powered financial insights.' },
                    ].map((c, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                            className={`p-6 glass rounded-2xl border-l-4 ${c.color}`}
                        >
                            <h4 className="font-bold mb-2">{c.title}</h4>
                            <p className="text-xs text-foreground/50 leading-relaxed">{c.body}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SystemDiagram;
