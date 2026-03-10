import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Zap, ShieldCheck } from 'lucide-react';

const stats = [
    {
        label: "Reduced API Latency",
        value: "30%",
        icon: <Zap className="text-amber-400" />,
        color: "from-amber-400/20"
    },
    {
        label: "Database Load Reduction",
        value: "45%",
        icon: <TrendingUp className="text-emerald-400" />,
        color: "from-emerald-400/20"
    },
    {
        label: "Platform Active Users",
        value: "10K+",
        icon: <Users className="text-primary" />,
        color: "from-primary/20"
    },
    {
        label: "Uptime Maintenance",
        value: "99.9%",
        icon: <ShieldCheck className="text-purple-400" />,
        color: "from-purple-400/20"
    }
];

const ImpactStats = () => {
    return (
        <section className="py-20 px-6 bg-surface/10 border-y border-border/20">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative group flex flex-col items-center text-center space-y-4"
                        >
                            <div className={`p-4 rounded-2xl bg-gradient-to-br ${stat.color} to-transparent border border-border/50 group-hover:scale-110 transition-transform duration-500`}>
                                {stat.icon}
                            </div>
                            <div>
                                <motion.span
                                    className="text-4xl md:text-5xl font-black block mb-1"
                                >
                                    {stat.value}
                                </motion.span>
                                <span className="text-xs uppercase tracking-widest text-foreground/40 font-bold">
                                    {stat.label}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ImpactStats;
