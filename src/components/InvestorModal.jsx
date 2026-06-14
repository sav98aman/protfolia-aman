import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, TrendingUp, Layers, Cpu, ShieldCheck, ArrowRight, ExternalLink, AlertTriangle, Users, BarChart3, Rocket, HelpCircle } from 'lucide-react';

const InvestorModal = ({ isOpen, onClose }) => {
    const [activeTab, setActiveTab] = useState('overview');

    if (!isOpen) return null;

    const emailSubject = encodeURIComponent("NyayaTrack Investment Inquiry");
    const emailBody = encodeURIComponent(
        "Hi Aman,\n\nI saw the investor relations page on your portfolio and I am interested in learning more about NyayaTrack. Please share the pitch deck and financial projections.\n\nBest regards,\n[Your Name]\n[Your Fund / Organization]"
    );
    const emailHref = `mailto:aman.kum.verma98@gmail.com?subject=${emailSubject}&body=${emailBody}`;

    const tabs = [
        { id: 'overview', label: 'Overview & Demo', icon: <Rocket size={14} /> },
        { id: 'utilization', label: 'Investment & Utilization', icon: <Layers size={14} /> },
        { id: 'problem', label: 'Market Problem', icon: <AlertTriangle size={14} /> },
        { id: 'financials', label: 'Growth & Exit', icon: <BarChart3 size={14} /> },
        { id: 'faq', label: 'Investor FAQ', icon: <HelpCircle size={14} /> },
    ];

    const allocationData = [
        { category: "Hiring & Core Team", percent: 50, color: "bg-primary", amount: "₹50 Lakhs", description: "CTO, 2 Backend Engineers to build Legal Knowledge Graph, Growth Marketer, and Legal Expert." },
        { category: "Marketing & Acquisition", percent: 30, color: "bg-emerald-400", amount: "₹30 Lakhs", description: "Bar Council state endorsements, advocate-to-advocate referral programs, and targeted SEO/LinkedIn citizen campaigns." },
        { category: "Tech & Infrastructure", percent: 20, color: "bg-secondary", amount: "₹20 Lakhs", description: "Custom LLM training, data scraping, and eCourts API integration for real-time tracking across major High Courts." }
    ];

    const faqQuestions = [
        {
            q: "Who currently owns and controls the company?",
            a: "The company is currently 100% owned and operated by a single founder (Aman Kumar). There are no co-founders, advisors, or external equity holders on the cap table, offering new seed investors an exceptionally clean cap table and a direct partnership with the builder."
        },
        {
            q: "Why raise ₹1 Crore if the V1 product is already ready for production launch?",
            a: "The core technology (counsel portal, client dashboard, case updates, escrow setup) is fully built and deployed. The seed funding is required strictly to fuel market launch operations, initiate state-level Bar Council marketing partnerships, upgrade to production cloud infrastructure, and fund the next phase (fine-tuning our legal-specific AI research assistant)."
        },
        {
            q: "How does the platform acquire advocates and build supply-side density?",
            a: "We acquire advocates via direct partnerships and endorsements from state Bar Councils, a referral program offering lawyer-to-lawyer incentives, and direct LinkedIn outreach targeted at legal practitioners across major High Courts."
        },
        {
            q: "What is the primary monetization model?",
            a: "NyayaTrack monetizes through two primary streams: a transaction-based commission (10–20%) on case milestone payments processed through our escrow gateway, and a SaaS subscription (₹2,000–10,000/month) for lawyers utilizing advanced AI research, drafting automation, and office practice tools."
        }
    ];

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop Glow & Blur */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed inset-0 bg-background/85 backdrop-blur-2xl"
            />

            {/* Modal Content Wrapper */}
            <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="relative w-full max-w-5xl bg-surface/40 border border-border/40 rounded-[2.5rem] overflow-hidden shadow-2xl backdrop-blur-md z-10 my-8 flex flex-col max-h-[90vh]"
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 rounded-full bg-surface-lighter/50 border border-border/40 text-foreground/60 hover:text-foreground hover:bg-surface-lighter transition-all cursor-pointer z-50"
                >
                    <X size={20} />
                </button>

                {/* Banner / Header */}
                <div className="p-8 pb-4 border-b border-border/20 relative shrink-0">
                    <div className="absolute top-0 left-0 w-96 h-32 bg-primary/10 rounded-full blur-[80px] -z-10" />
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-400/30 bg-emerald-400/5 text-emerald-400 text-[10px] font-mono uppercase tracking-widest mb-3">
                        🟢 V1 Production Ready
                    </span>
                    <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-2">
                        NyayaTrack <span className="text-gradient">Investor Portal</span>
                    </h2>
                    <p className="text-sm text-foreground/50 max-w-2xl">
                        India's Legal Operating System — redefining lawyer marketplace, case tracking, and legal workflows.
                    </p>
                </div>

                {/* Tab Navigation */}
                <div className="flex border-b border-border/10 bg-surface/20 overflow-x-auto shrink-0 custom-scrollbar">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-5 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer shrink-0 ${
                                activeTab === tab.id
                                    ? 'border-primary text-primary bg-primary/5'
                                    : 'border-transparent text-foreground/40 hover:text-foreground/80 hover:bg-surface/10'
                            }`}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content Panel (Scrollable) */}
                <div className="p-8 overflow-y-auto flex-1 custom-scrollbar">
                    <AnimatePresence mode="wait">
                        {activeTab === 'overview' && (
                            <motion.div
                                key="overview"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="space-y-6"
                            >
                                {/* Showcase & Summary */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                                    <div className="space-y-4">
                                        <h3 className="text-xl font-bold">India's First Legal Operating System</h3>
                                        <p className="text-sm text-foreground/60 leading-relaxed">
                                            NyayaTrack (BhartNyaya) isn't just a lawyer marketplace—it is a comprehensive digital legal infrastructure. 
                                            We connect clients and verified advocates via secure OTP verification, milestone-based escrow payments, 
                                            and automated real-time eCourts case updates.
                                        </p>
                                        <div className="flex flex-wrap gap-3">
                                            <div className="px-3 py-2 bg-surface rounded-xl border border-border/50 text-xs">
                                                ✅ <span className="font-bold text-foreground">100+ Onboarded Lawyers</span>
                                            </div>
                                            <div className="px-3 py-2 bg-surface rounded-xl border border-border/50 text-xs">
                                                ✅ <span className="font-bold text-foreground">50+ Beta Cases Managed</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Live Sandbox Card */}
                                    <div className="glass-morphism rounded-3xl p-6 border border-primary/20 bg-primary/5 relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-[40px]" />
                                        <h4 className="font-bold text-base text-foreground/90 mb-1 flex items-center gap-2">
                                            <ExternalLink size={16} className="text-primary" /> Live Application Sandbox
                                        </h4>
                                        <p className="text-xs text-foreground/50 mb-5 leading-relaxed">
                                            The platform is 100% built, tested, and ready for production launch. Connect, register as an advocate or client, and track mock legal hearings today.
                                        </p>
                                        <motion.a
                                            href="https://nyayatrack-web.onrender.com/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="w-full py-3 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 text-xs cursor-pointer"
                                        >
                                            Explore Live App Demo <ArrowRight size={14} />
                                        </motion.a>
                                        <div className="text-[10px] text-center text-foreground/30 mt-2 font-mono">
                                            nyayatrack-web.onrender.com
                                        </div>
                                    </div>
                                </div>

                                <div className="h-px bg-border/20" />

                                {/* Feature Cards */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="glass-morphism rounded-2xl p-5 border border-border/20">
                                        <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-3">
                                            🔍
                                        </div>
                                        <h4 className="font-bold text-sm mb-1">AI-Powered Matching</h4>
                                        <p className="text-xs text-foreground/50 leading-relaxed">
                                            Clients describe issues in plain language, and our NLP engine matches them with verified niche legal experts.
                                        </p>
                                    </div>
                                    <div className="glass-morphism rounded-2xl p-5 border border-border/20">
                                        <div className="w-8 h-8 rounded-lg bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400 mb-3">
                                            💳
                                        </div>
                                        <h4 className="font-bold text-sm mb-1">Milestone Escrows</h4>
                                        <p className="text-xs text-foreground/50 leading-relaxed">
                                            Payments are held securely and released to counsels only when specific case milestones are reached/met.
                                        </p>
                                    </div>
                                    <div className="glass-morphism rounded-2xl p-5 border border-border/20">
                                        <div className="w-8 h-8 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary mb-3">
                                            📅
                                        </div>
                                        <h4 className="font-bold text-sm mb-1">eCourts API Tracking</h4>
                                        <p className="text-xs text-foreground/50 leading-relaxed">
                                            Integrates directly with state court database nodes to dispatch real-time hearing alerts via WhatsApp.
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'utilization' && (
                            <motion.div
                                key="utilization"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="space-y-6"
                            >
                                <div className="mb-4">
                                    <h3 className="text-xl font-bold mb-1">₹1 Crore Seed Round Ask</h3>
                                    <p className="text-xs text-foreground/50">
                                        Raising **₹1 Crore** at a **₹10 Crore Valuation** (offering **10% Equity**). Because the V1 product is already fully built, funding is allocated strictly for launch, operations, and scaling.
                                    </p>
                                </div>

                                {/* Fund allocation bars */}
                                <div className="space-y-6">
                                    {allocationData.map((item, index) => (
                                        <div key={index} className="space-y-2">
                                            <div className="flex justify-between items-end">
                                                <div>
                                                    <span className="text-sm font-bold text-foreground/80">{item.category}</span>
                                                    <span className="text-xs text-foreground/40 ml-2 font-mono">({item.amount})</span>
                                                </div>
                                                <span className="text-sm font-mono font-bold text-primary">{item.percent}%</span>
                                            </div>
                                            <div className="w-full h-2 bg-surface/50 rounded-full overflow-hidden border border-border/10">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${item.percent}%` }}
                                                    transition={{ duration: 0.8, delay: index * 0.1 }}
                                                    className={`h-full ${item.color}`}
                                                />
                                            </div>
                                            <p className="text-xs text-foreground/50 leading-relaxed">{item.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'problem' && (
                            <motion.div
                                key="problem"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="space-y-6"
                            >
                                <div>
                                    <h3 className="text-xl font-bold mb-1">India's Legal System is in Crisis</h3>
                                    <p className="text-xs text-foreground/50">
                                        We target a broken, high-friction ₹55,000 Crore ($7B+) market with zero digital infrastructure.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Client Problems */}
                                    <div className="glass-morphism rounded-2xl p-6 border border-border/20 space-y-4">
                                        <h4 className="text-red-400 font-bold text-sm flex items-center gap-2">🔴 For Clients</h4>
                                        <ul className="space-y-2.5 text-xs text-foreground/60 leading-relaxed">
                                            <li>• <span className="font-bold text-foreground/80">Trust Deficit</span>: 30% of unqualified legal practitioners in the system (Bar Council of India).</li>
                                            <li>• <span className="font-bold text-foreground/80">No Price Transparency</span>: Fee quotes are highly opaque and erratic.</li>
                                            <li>• <span className="font-bold text-foreground/80">Inaccessible Justice</span>: 80% of citizens cannot afford representation.</li>
                                            <li>• <span className="font-bold text-foreground/80">No Digital Tracking</span>: Manual court tracking forces physical courtroom visits.</li>
                                        </ul>
                                    </div>

                                    {/* Lawyer Problems */}
                                    <div className="glass-morphism rounded-2xl p-6 border border-border/20 space-y-4">
                                        <h4 className="text-red-400 font-bold text-sm flex items-center gap-2">🔴 For Lawyers</h4>
                                        <ul className="space-y-2.5 text-xs text-foreground/60 leading-relaxed">
                                            <li>• <span className="font-bold text-foreground/80">Acquisition Bottlenecks</span>: Forced to rely entirely on legacy word-of-mouth.</li>
                                            <li>• <span className="font-bold text-foreground/80">Admin Bloat</span>: 50% of active hours lost to document filings, billing, and scheduling.</li>
                                            <li>• <span className="font-bold text-foreground/80">No Practice Tools</span>: 90% of local chambers rely on Excel spreadsheets or WhatsApp.</li>
                                        </ul>
                                    </div>
                                </div>

                                {/* Statistics Table */}
                                <div className="glass-morphism rounded-2xl border border-border/20 overflow-hidden">
                                    <table className="w-full text-left text-xs border-collapse">
                                        <thead>
                                            <tr className="bg-surface/50 text-foreground/40 border-b border-border/10 font-mono">
                                                <th className="p-3 font-bold">Statistic</th>
                                                <th className="p-3 font-bold">Source</th>
                                                <th className="p-3 font-bold">Market Impact</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr className="border-b border-border/10">
                                                <td className="p-3 font-bold">40M+ Pending Cases</td>
                                                <td className="p-3 text-foreground/50">National Judicial Data Grid</td>
                                                <td className="p-3 text-foreground/60">Delays make justice unavailable.</td>
                                            </tr>
                                            <tr className="border-b border-border/10">
                                                <td className="p-3 font-bold">80% Can't Afford Counsel</td>
                                                <td className="p-3 text-foreground/50">World Bank</td>
                                                <td className="p-3 text-foreground/60">Huge demand for cost transparency.</td>
                                            </tr>
                                            <tr>
                                                <td className="p-3 font-bold">₹55,000 Cr Market Size</td>
                                                <td className="p-3 text-foreground/50">IBEF</td>
                                                <td className="p-3 text-foreground/60">Enormous TAM with zero primary digital consolidation.</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'financials' && (
                            <motion.div
                                key="financials"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="space-y-6"
                            >
                                <div>
                                    <h3 className="text-xl font-bold mb-1">Growth Projections & Exit Paths</h3>
                                    <p className="text-xs text-foreground/50">
                                        5-Year blueprint targeting exit returns for seed round participants.
                                    </p>
                                </div>

                                {/* Growth table */}
                                <div className="glass-morphism rounded-2xl border border-border/20 overflow-hidden">
                                    <table className="w-full text-left text-xs border-collapse">
                                        <thead>
                                            <tr className="bg-surface/50 text-foreground/40 border-b border-border/10 font-mono">
                                                <th className="p-3 font-bold">Year</th>
                                                <th className="p-3 font-bold">Projected Revenue</th>
                                                <th className="p-3 font-bold">Counsels Onboarded</th>
                                                <th className="p-3 font-bold">Valuation Target</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr className="border-b border-border/10">
                                                <td className="p-3 font-bold">Year 1</td>
                                                <td className="p-3 text-emerald-400">₹25 Lakhs</td>
                                                <td className="p-3">1,000</td>
                                                <td className="p-3 font-mono font-bold text-foreground/80">₹10 Crore</td>
                                            </tr>
                                            <tr className="border-b border-border/10">
                                                <td className="p-3 font-bold">Year 2</td>
                                                <td className="p-3 text-emerald-400">₹1 Crore</td>
                                                <td className="p-3">10,000</td>
                                                <td className="p-3 font-mono font-bold text-foreground/80">₹50 Crore</td>
                                            </tr>
                                            <tr className="border-b border-border/10">
                                                <td className="p-3 font-bold">Year 3</td>
                                                <td className="p-3 text-emerald-400">₹5 Crore</td>
                                                <td className="p-3">50,000</td>
                                                <td className="p-3 font-mono font-bold text-foreground/80">₹250 Crore</td>
                                            </tr>
                                            <tr>
                                                <td className="p-3 font-bold">Year 5</td>
                                                <td className="p-3 text-emerald-400">₹50 Crore</td>
                                                <td className="p-3">200,000</td>
                                                <td className="p-3 font-mono font-bold text-primary">₹2,000 Crore</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>

                                {/* Exit Paths */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="p-4 rounded-xl bg-surface/50 border border-border/30 text-center">
                                        <div className="text-[10px] font-mono uppercase text-foreground/30 mb-1">Secondary Sale</div>
                                        <div className="font-bold text-sm text-foreground/90">Year 3 Round</div>
                                        <div className="text-[10px] text-emerald-400 mt-1 font-bold">25x Potential Return</div>
                                    </div>
                                    <div className="p-4 rounded-xl bg-surface/50 border border-border/30 text-center">
                                        <div className="text-[10px] font-mono uppercase text-foreground/30 mb-1">Acquisition Exit</div>
                                        <div className="font-bold text-sm text-foreground/90">Year 5 Launch</div>
                                        <div className="text-[10px] text-emerald-400 mt-1 font-bold">200x Potential Return</div>
                                    </div>
                                    <div className="p-4 rounded-xl bg-surface/50 border border-border/30 text-center">
                                        <div className="text-[10px] font-mono uppercase text-foreground/30 mb-1">Public Listing / IPO</div>
                                        <div className="font-bold text-sm text-foreground/90">Year 8 Exit</div>
                                        <div className="text-[10px] text-emerald-400 mt-1 font-bold">500x Potential Return</div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'faq' && (
                            <motion.div
                                key="faq"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="space-y-6"
                            >
                                <div>
                                    <h3 className="text-xl font-bold mb-1">Investor FAQ</h3>
                                    <p className="text-xs text-foreground/50">
                                        Answers to key operational, technical, and capitalization questions.
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    {faqQuestions.map((item, index) => (
                                        <div
                                            key={index}
                                            className="glass-morphism rounded-2xl p-6 border border-border/20 space-y-2"
                                        >
                                            <h4 className="font-bold text-sm text-primary flex items-start gap-2">
                                                <span className="shrink-0 font-mono text-xs mt-0.5 bg-primary/10 px-1.5 py-0.5 rounded text-primary">Q</span>
                                                {item.q}
                                            </h4>
                                            <div className="flex items-start gap-2 text-xs text-foreground/60 leading-relaxed pl-7">
                                                {item.a}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Footer Call to Action */}
                <div className="p-8 border-t border-border/20 bg-surface/10 shrink-0 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="text-center md:text-left">
                        <h4 className="font-bold text-sm">Let's Discuss the Opportunity</h4>
                        <p className="text-[10px] text-foreground/40 font-mono">
                            Direct Pitch & Cap Table details are available upon request.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <motion.a
                            href={emailHref}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="flex-1 md:flex-none px-6 py-3 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 text-xs cursor-pointer"
                        >
                            <Mail size={14} /> Connect via Email <ArrowRight size={12} />
                        </motion.a>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default InvestorModal;
