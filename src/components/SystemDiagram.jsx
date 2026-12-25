import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Database, Server, Zap, MessageSquare, Globe,
    Cloud, Activity, BarChart2, Layers, Cpu, Shield, Bot
} from 'lucide-react';

const Node = ({ icon, label, sub, color, ring, large, onMouseEnter, onMouseLeave }) => (
    <div 
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className={`
        glass flex flex-col items-center gap-1.5 rounded-2xl border
        ${large ? 'p-6 min-w-[120px]' : 'p-3 min-w-[90px]'}
        relative overflow-hidden transition-all duration-300 hover:scale-[1.05] hover:border-primary/60 cursor-help
    `}>
        {large && (
            <div className="absolute inset-0 rounded-2xl border border-primary/20 animate-ping opacity-20 pointer-events-none" />
        )}
        <div style={{ color }}>{icon}</div>
        <span className={`font-bold text-center leading-tight ${large ? 'text-sm' : 'text-[10px]'}`}>{label}</span>
        <span className="text-[8px] text-foreground/35 text-center leading-tight uppercase tracking-wide">{sub}</span>
    </div>
);

const Arrow = () => (
    <div className="flex items-center self-center mb-6 shrink-0">
        <div className="w-6 md:w-10 h-px bg-gradient-to-r from-primary/10 via-accent/40 to-primary/10" />
        <div className="border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent border-l-[5px] border-l-accent/40 ml-0.5" />
    </div>
);

const NODE_REASONS = {
    // Clients
    "Browser": "Access portal for standard web clients using secure HTTPS protocols.",
    "Mobile App": "Native mobile client designed for active real-time trading updates.",
    "Web Portal": "Responsive customer administration and analytical interface.",
    "Python SDK": "Enables programmatic algorithmic trading and external research requests.",
    "Websocket UI": "High-speed trading UI that maintains a persistent connection for live updates.",
    "Webhook Node": "Receives real-time triggers and transaction confirmations from third-party APIs.",
    "AI Advisor UI": "Chat interface for interacting with financial planning agents.",
    "Auto-Trader": "Automated system executing algorithmic trades based on agent recommendations.",
    
    // Gateways
    "API Gateway": "Acts as a single entry point for routing, rate limiting, and SSL termination.",
    "Traefik": "Modern HTTP reverse proxy and load balancer optimized for container deployments.",
    "NGINX": "Ultra-fast reverse proxy managing SSL termination and websocket load distribution.",
    "LLM Gateway": "Routes semantic queries to appropriate models and runs safety/moderation checks.",
    
    // Core API
    "Spring Boot": "Enterprise-grade microservice platform with strong transaction guarantees.",
    "FastAPI": "High-performance Python framework optimized for fast async IO and ML tasks.",
    "Go / Gin": "Lightweight, highly concurrent engine built for low-latency websocket execution.",
    "LangGraph": "Multi-agent graph orchestrator modeling complex reasoning cycles and state.",
    
    // Data Layer
    "MySQL": "Relational database maintaining high ACID compliance for user accounts and ledger data.",
    "PostgreSQL": "Robust relational database holding structured logs and metadata.",
    "TimescaleDB": "Relational time-series database optimized for fast financial market ticks.",
    "Milvus": "Scalable vector database engineered to query millions of high-dimensional embeddings.",
    "Redis": "In-memory database used for low-latency caching, pub/sub streams, and agent memory.",
    "MongoDB": "Flexible document store optimized for unstructured real-time analytics.",
    "Qdrant": "High-performance vector database utilized for semantic document lookup.",
    "CockroachDB": "Distributed SQL database offering global transactional consistency.",
    "Knowledge Base": "Hierarchical file store maintaining context for RAG processing.",
    "Kafka": "Event streaming cluster handling high-throughput message pipelines.",
    "Celery": "Distributed asynchronous task runner for background workers.",
    "gRPC Nodes": "Ultra-fast internal RPC server enabling type-safe inter-service communication.",
    "Agent Tools": "Pre-configured API extensions executing database searches and external actions.",
    
    // Infra / AI
    "AWS Cloud": "Secure, multi-region host hosting microservices with automatic scaling.",
    "GCP Cloud": "Google Cloud platform hosting AI and semantic vector infrastructure.",
    "K8s Cluster": "Kubernetes orchestration maintaining automatic failover and container scaling.",
    "AWS": "Resilient infrastructure node providing secure VPS compute resources.",
    "Prometheus": "Time-series database collecting operational metrics and CPU/latency alerts.",
    "Langfuse": "LLM engineering platform tracking tracing data, cost, and response quality.",
    "Grafana": "Interactive dashboards displaying system health and telemetry in real-time.",
    "OpenAI": "Generative model powering financial intent recognition and analysis.",
    "Claude 3.5": "High-reasoning LLM used for complex drafting and contract analysis.",
    "Docker": "Container virtualization system guaranteeing identical dev and production runtimes.",
    "Gemini 2.5": "Google's high-speed multimodal reasoning model executing agent instructions."
};

const ARCHITECTURES = {
    java: {
        id: "java",
        title: "Spring Boot Microservices",
        description: "Fintech Platform — High availability banking architecture with distributed caches and telemetry.",
        core: { label: "Spring Boot", sub: "Microservices", color: "#3b82f6", icon: <Server size={36} className="text-primary" /> },
        clients: [
            { icon: <Globe size={18} />, label: "Browser", sub: "Client Portal", color: "#3b82f6", ring: "border-blue-500/40" },
            { icon: <Cpu size={18} />, label: "Mobile App", sub: "Trading UI", color: "#06b6d4", ring: "border-cyan-500/40" }
        ],
        gateway: { icon: <Shield size={18} />, label: "API Gateway", sub: "Load Balancer", color: "#8b5cf6", ring: "border-violet-500/40" },
        data: [
            { icon: <Database size={16} />, label: 'MySQL', sub: 'Primary DB', color: '#3b82f6', ring: 'border-blue-500/40' },
            { icon: <Zap size={16} />, label: 'Redis', sub: 'Distributed Cache', color: '#ef4444', ring: 'border-red-500/40' },
            { icon: <Layers size={16} />, label: 'MongoDB', sub: 'NoSQL Store', color: '#22c55e', ring: 'border-emerald-500/40' },
            { icon: <MessageSquare size={16} />, label: 'Kafka', sub: 'Event Stream', color: '#f97316', ring: 'border-orange-500/40' }
        ],
        infra: [
            { icon: <Cloud size={16} />, label: 'AWS Cloud', sub: 'ECS / RDS', color: '#f59e0b', ring: 'border-amber-500/40' },
            { icon: <Activity size={16} />, label: 'Prometheus', sub: 'Metrics', color: '#ef4444', ring: 'border-red-400/40' },
            { icon: <BarChart2 size={16} />, label: 'Grafana', sub: 'Dashboards', color: '#f97316', ring: 'border-orange-400/40' },
            { icon: <Bot size={16} />, label: 'OpenAI', sub: 'Financial RAG', color: '#06b6d4', ring: 'border-cyan-500/40' }
        ]
    },
    python: {
        id: "python",
        title: "FastAPI & Vector Search",
        description: "AI Financial Engine — High-performance Python backend optimized for machine learning & semantic search.",
        core: { label: "FastAPI", sub: "Python Core API", color: "#22c55e", icon: <Server size={36} className="text-emerald-400" /> },
        clients: [
            { icon: <Globe size={18} />, label: "Web Portal", sub: "SaaS Client", color: "#22c55e", ring: "border-emerald-500/40" },
            { icon: <Cpu size={18} />, label: "Python SDK", sub: "API Access", color: "#f59e0b", ring: "border-amber-500/40" }
        ],
        gateway: { icon: <Shield size={18} />, label: "Traefik", sub: "API Gateway", color: "#06b6d4", ring: "border-cyan-500/40" },
        data: [
            { icon: <Database size={16} />, label: 'PostgreSQL', sub: 'Metadata DB', color: '#3b82f6', ring: 'border-blue-500/40' },
            { icon: <Zap size={16} />, label: 'Redis', sub: 'Task Cache', color: '#ef4444', ring: 'border-red-500/40' },
            { icon: <Layers size={16} />, label: 'Qdrant', sub: 'Vector DB', color: '#8b5cf6', ring: 'border-violet-500/40' },
            { icon: <MessageSquare size={16} />, label: 'Celery', sub: 'Worker Queue', color: '#f97316', ring: 'border-orange-500/40' }
        ],
        infra: [
            { icon: <Cloud size={16} />, label: 'GCP Cloud', sub: 'Engine / SQL', color: '#f59e0b', ring: 'border-amber-500/40' },
            { icon: <Activity size={16} />, label: 'Langfuse', sub: 'LLM Trace', color: '#06b6d4', ring: 'border-cyan-500/40' },
            { icon: <BarChart2 size={16} />, label: 'Grafana', sub: 'Monitoring', color: '#f97316', ring: 'border-orange-400/40' },
            { icon: <Bot size={16} />, label: 'Claude 3.5', sub: 'LLM Reasoning', color: '#8b5cf6', ring: 'border-violet-500/40' }
        ]
    },
    go: {
        id: "go",
        title: "Go High-Frequency Connector",
        description: "Real-time Order Routing — Ultra-low latency engine handling thousands of websocket market connections.",
        core: { label: "Go / Gin", sub: "REST/WS Engine", color: "#06b6d4", icon: <Server size={36} className="text-cyan-400" /> },
        clients: [
            { icon: <Globe size={18} />, label: "Websocket UI", sub: "Real-time UI", color: "#06b6d4", ring: "border-cyan-500/40" },
            { icon: <Cpu size={18} />, label: "Webhook Node", sub: "Trigger Client", color: "#8b5cf6", ring: "border-violet-500/40" }
        ],
        gateway: { icon: <Shield size={18} />, label: "NGINX", sub: "Reverse Proxy", color: "#22c55e", ring: "border-emerald-500/40" },
        data: [
            { icon: <Database size={16} />, label: 'TimescaleDB', sub: 'Time Series DB', color: '#3b82f6', ring: 'border-blue-500/40' },
            { icon: <Zap size={16} />, label: 'Redis', sub: 'Pub/Sub Stream', color: '#ef4444', ring: 'border-red-500/40' },
            { icon: <Layers size={16} />, label: 'CockroachDB', sub: 'Distributed SQL', color: '#8b5cf6', ring: 'border-violet-500/40' },
            { icon: <MessageSquare size={16} />, label: 'gRPC Nodes', sub: 'Internal RPC', color: '#f97316', ring: 'border-orange-500/40' }
        ],
        infra: [
            { icon: <Cloud size={16} />, label: 'K8s Cluster', sub: 'EKS Pods', color: '#3b82f6', ring: 'border-blue-500/40' },
            { icon: <Activity size={16} />, label: 'Prometheus', sub: 'Latency Track', color: '#ef4444', ring: 'border-red-400/40' },
            { icon: <BarChart2 size={16} />, label: 'Grafana', sub: 'Cluster Telemetry', color: '#f97316', ring: 'border-orange-400/40' },
            { icon: <Bot size={16} />, label: 'Docker', sub: 'Alpine Container', color: '#06b6d4', ring: 'border-cyan-500/40' }
        ]
    },
    agent: {
        id: "agent",
        title: "LLM Multi-Agent System",
        description: "Autonomous Workflow Orchestration — Distributed LLM agents solving analytical problems using tools.",
        core: { label: "LangGraph", sub: "Agent Orchestrator", color: "#8b5cf6", icon: <Server size={36} className="text-violet-400" /> },
        clients: [
            { icon: <Globe size={18} />, label: "AI Advisor UI", sub: "Chat Interface", color: "#8b5cf6", ring: "border-violet-500/40" },
            { icon: <Cpu size={18} />, label: "Auto-Trader", sub: "Agent Bot", color: "#f59e0b", ring: "border-amber-500/40" }
        ],
        gateway: { icon: <Shield size={18} />, label: "LLM Gateway", sub: "Semantic Router", color: "#ef4444", ring: "border-red-500/40" },
        data: [
            { icon: <Database size={16} />, label: 'Milvus', sub: 'Semantic Vector', color: '#3b82f6', ring: 'border-blue-500/40' },
            { icon: <Zap size={16} />, label: 'Redis', sub: 'Agent Memory', color: '#ef4444', ring: 'border-red-500/40' },
            { icon: <Layers size={16} />, label: 'Knowledge Base', sub: 'RAG Embeds', color: '#22c55e', ring: 'border-emerald-500/40' },
            { icon: <MessageSquare size={16} />, label: 'Agent Tools', sub: 'API Connectors', color: '#f97316', ring: 'border-orange-500/40' }
        ],
        infra: [
            { icon: <Cloud size={16} />, label: 'AWS', sub: 'EC2 Compute', color: '#f59e0b', ring: 'border-amber-500/40' },
            { icon: <Activity size={16} />, label: 'Langfuse', sub: 'Trace Observability', color: '#06b6d4', ring: 'border-cyan-500/40' },
            { icon: <BarChart2 size={16} />, label: 'Grafana', sub: 'Latency Traces', color: '#f97316', ring: 'border-orange-400/40' },
            { icon: <Bot size={16} />, label: 'Gemini 2.5', sub: 'Reasoning Engine', color: '#06b6d4', ring: 'border-cyan-500/40' }
        ]
    }
};

const SystemDiagram = () => {
    const [activeArch, setActiveArch] = useState('java');
    const [hoveredReason, setHoveredReason] = useState(null);
    const autoPlayRef = useRef(null);

    const keys = Object.keys(ARCHITECTURES);

    const startTimer = () => {
        stopTimer();
        autoPlayRef.current = setInterval(() => {
            setActiveArch((prev) => {
                const nextIndex = (keys.indexOf(prev) + 1) % keys.length;
                return keys[nextIndex];
            });
        }, 30000); // 30 second slide timing
    };

    const stopTimer = () => {
        if (autoPlayRef.current) {
            clearInterval(autoPlayRef.current);
        }
    };

    useEffect(() => {
        startTimer();
        return () => stopTimer();
    }, []);

    const handleTabClick = (archId) => {
        setActiveArch(archId);
        // Reset timer when clicked manually so it doesn't immediately slide
        startTimer();
    };

    const handleNodeHover = (label) => {
        setHoveredReason(NODE_REASONS[label] || null);
    };

    const currentData = ARCHITECTURES[activeArch];

    return (
        <section id="system" className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-mono uppercase tracking-widest mb-6">
                        System Designs
                    </span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
                        Backend <span className="text-gradient">Architectures</span>
                    </h2>
                    <p className="text-foreground/40 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
                        Interactive blueprints demonstrating my capabilities in building secure, distributed, and scalable software environments.
                    </p>
                </div>

                {/* Tab Controls */}
                <div className="flex justify-center mb-8 sm:mb-12">
                    <div className="glass rounded-full p-1.5 flex flex-nowrap gap-1 sm:gap-2 max-w-full overflow-x-auto custom-scrollbar">
                        {Object.values(ARCHITECTURES).map((arch) => (
                            <button
                                key={arch.id}
                                onClick={() => handleTabClick(arch.id)}
                                className={`px-3 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold transition-all duration-300 cursor-pointer shrink-0 uppercase tracking-wider ${
                                    activeArch === arch.id
                                        ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                        : 'text-foreground/40 hover:text-foreground/70'
                                }`}
                            >
                                {arch.id === 'java' && 'Java Spring'}
                                {arch.id === 'python' && 'Python FastAPI'}
                                {arch.id === 'go' && 'Go Broker'}
                                {arch.id === 'agent' && 'LLM Agent'}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Diagram Container */}
                <div className="glass-morphism rounded-3xl md:rounded-[2.5rem] p-4 sm:p-8 md:p-12 border border-border/30 shadow-2xl relative min-h-[380px] md:min-h-[500px] flex flex-col justify-between">
                    
                    {/* Active Architecture Summary */}
                    <div className="mb-6 sm:mb-8 text-center md:text-left">
                        <h3 className="text-lg sm:text-xl font-bold mb-1 text-primary">{currentData.title}</h3>
                        <p className="text-xs text-foreground/50 leading-relaxed max-w-2xl">{currentData.description}</p>
                    </div>

                    {/* Nodes flow with fade-in and crossfade */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeArch}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="flex flex-nowrap items-center justify-start md:justify-center gap-1 md:gap-0 overflow-x-auto py-4 px-1 custom-scrollbar"
                        >
                            {/* 1. Clients */}
                            <div className="flex flex-col items-center gap-4 justify-center shrink-0">
                                {currentData.clients.map((c, i) => (
                                    <Node 
                                        key={i} 
                                        {...c} 
                                        onMouseEnter={() => handleNodeHover(c.label)}
                                        onMouseLeave={() => handleNodeHover(null)}
                                    />
                                ))}
                                <span className="text-[9px] text-foreground/20 uppercase tracking-widest font-mono mt-1">Clients</span>
                            </div>

                            <Arrow />

                            {/* 2. Gateway */}
                            <div className="flex flex-col items-center justify-center shrink-0">
                                <Node 
                                    {...currentData.gateway} 
                                    onMouseEnter={() => handleNodeHover(currentData.gateway.label)}
                                    onMouseLeave={() => handleNodeHover(null)}
                                />
                                <span className="text-[9px] text-foreground/20 uppercase tracking-widest font-mono mt-1">Gateway</span>
                            </div>

                            <Arrow />

                            {/* 3. Core Engine */}
                            <div className="flex flex-col items-center justify-center shrink-0">
                                <Node 
                                    {...currentData.core} 
                                    ring="border-primary/50" 
                                    large 
                                    onMouseEnter={() => handleNodeHover(currentData.core.label)}
                                    onMouseLeave={() => handleNodeHover(null)}
                                />
                                <span className="text-[9px] text-foreground/20 uppercase tracking-widest font-mono mt-1">Core Logic</span>
                            </div>

                            <Arrow />

                            {/* 4. Data Layer */}
                            <div className="flex flex-col items-center gap-2 justify-center shrink-0">
                                {currentData.data.map((d, i) => (
                                    <Node 
                                        key={i} 
                                        {...d} 
                                        onMouseEnter={() => handleNodeHover(d.label)}
                                        onMouseLeave={() => handleNodeHover(null)}
                                    />
                                ))}
                                <span className="text-[9px] text-foreground/20 uppercase tracking-widest font-mono mt-1">Data Layer</span>
                            </div>

                            <Arrow />

                            {/* 5. Infrastructure / AI */}
                            <div className="flex flex-col items-center gap-2 justify-center shrink-0">
                                {currentData.infra.map((inf, i) => (
                                    <Node 
                                        key={i} 
                                        {...inf} 
                                        onMouseEnter={() => handleNodeHover(inf.label)}
                                        onMouseLeave={() => handleNodeHover(null)}
                                    />
                                ))}
                                <span className="text-[9px] text-foreground/20 uppercase tracking-widest font-mono mt-1">Infra / AI</span>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Rationale Box */}
                    <div className="mt-8 p-4 rounded-xl bg-surface/50 border border-border/20 min-h-[56px] flex items-center justify-center text-center">
                        <AnimatePresence mode="wait">
                            <motion.p
                                key={hoveredReason || 'default'}
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -5 }}
                                className="text-xs text-foreground/70 font-mono"
                            >
                                {hoveredReason ? (
                                    <span>💡 <span className="font-bold text-primary">Design Rationale:</span> {hoveredReason}</span>
                                ) : (
                                    "💡 Tip: Hover over any architecture component to view its design rationale."
                                )}
                            </motion.p>
                        </AnimatePresence>
                    </div>

                </div>

                {/* Performance stats cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mt-8 sm:mt-12">
                    {[
                        { color: 'border-primary', title: 'High Availability', body: 'Distributed systems deployed across redundant cloud containers (AWS/GCP) with sub-second health alerting.' },
                        { color: 'border-accent', title: 'Telemetry & Profiling', body: 'Structured trace logging and execution metrics monitored in real-time using Prometheus, Grafana, and Langfuse.' },
                        { color: 'border-emerald-500', title: 'High-Throughput IO', body: 'Event-driven message queues and optimized query indexing enabling ultra-low latency response cycles.' },
                    ].map((c, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`p-6 glass rounded-2xl border-l-4 ${c.color} hover:border-l-primary transition-all duration-300`}
                        >
                            <h4 className="font-bold mb-2 text-sm text-foreground/90">{c.title}</h4>
                            <p className="text-xs text-foreground/50 leading-relaxed">{c.body}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SystemDiagram;
