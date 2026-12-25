import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { Briefcase, CheckCircle, BookOpen, Loader, Sparkles, RotateCcw, Upload, FileText, X } from 'lucide-react';
import TypeWriterHeader from './TypeWriterHeader';
import { getResumeUrl } from '../lib/resumeConfig';
import { getExperienceStats } from '../lib/utils';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || '');

const stats = getExperienceStats();
const _expYears = stats.roundedYears; // 4 years (dynamically rounded to 4+ years)

const AMAN_PROFILE = `
Name: Aman Kumar
Role: Software Developer — Backend / Fintech / AI
Total professional experience: ${_expYears} years (${_expYears}+ years, March 2023 – present, current date ${new Date().toISOString().slice(0,7)})

EXPERIENCE:
1. Accenture Solutions Pvt Ltd — Software Engineer (March 2026 – Present)
   - Enterprise banking microservices for AIB (Allied Irish Banks) digital banking project
   - Secure banking APIs, distributed transaction pipelines, Kafka event streaming, cloud deployments
   Tech: Java 11+, Spring Boot, Microservices, AIB Banking APIs, Kafka, PostgreSQL, Redis, Docker, AWS / Cloud

2. Investobull Fintech Pvt Ltd — Software Developer (March 2023 – February 2026)
   - Intraday Screener (FUT/OPT, Technical Analysis, Chart Patterns), 10,000+ users, 99.9% uptime
   - Custom Backtesting Engine with DSL grammar for trading strategies
   - AI Financial Chatbot using RAG + OpenAI: 85% accuracy, 70% speed improvement
   - Portfolio AI Analysis tool for personalized investment insights
   - Redis caching: 30% API latency reduction, 45% DB load reduction
   - Prometheus + Grafana + ELK Stack for production monitoring
   Tech: Java, Spring Boot, Microservices, Redis, MySQL, Azure SQL DB, Azure Cosmos DB, Azure Service Bus, MongoDB, Kafka, WebSocket, OpenAI, Docker, AWS

3. JM Financial (Blinkx) — Backend Developer (Jun 2023 – Dec 2023)
   - User service & marketplace service for mobile trading insights platform
   - Broker integrations for order management and live data
   - Hibernate ORM, SQL Server, T-SQL query optimisation
   Tech: Java, Spring Boot, Microservices, Hibernate, MySQL, SQL Server, T-SQL, Swagger

TECHNICAL SKILLS:
- Backend: Java 8/11+ (PRIMARY — ${_expYears}+ years), Spring Boot, Microservices, Node.js, Python, C++, REST APIs, WebSockets
  NOTE: Java and C# share the same OOP paradigm; Aman's Java expertise is directly transferable to C#.
- Databases: MySQL, PostgreSQL, SQL Server, T-SQL, Redis, MongoDB, Azure Cosmos DB, Hibernate ORM, SQL tuning
- Cloud / Infra: Kubernetes (K8s), Docker, AWS (EKS/ECS/RDS), Azure (AKS, Azure SQL DB, Azure Cosmos DB, Azure Service Bus), Apache Kafka, RabbitMQ, Prometheus, Grafana, ELK Stack, CI/CD
- AI/ML: RAG architecture, OpenAI API, Vector databases, LLM integration, financial NLP
- Core CS: System Design, Event-Driven Architecture, DSA, API Gateway, Distributed Systems, Observability/Telemetry pipelines
- Frontend (light): React, Next.js
- Tools: Git, Docker, Swagger, Postman, IntelliJ

PROJECTS:
1. JobTrack AI — Application Intelligence & Pipeline OS (github.com/sav98aman/jobtrack-ai) — AI ATS alignment & career pipeline
2. Live GMP — Real-time IPO Grey Market Premium Tracker (livegmp.com) — solo-built, Next.js, SEO-optimized
3. Intraday Screener — Real-time FUT/OPT screener (intradayscreener.com) — 10k+ users, WebSocket alerts
4. AI Financial Chatbot (RAG) — OpenAI + Vector DB, internal Investobull product
5. Blinkx — Backend for JM Financial mobile trading platform (blinkx.in)

LeetCode: leetcode.com/u/AMAN9852/ (DSA, Problem Solving, High Concurrency)

EDUCATION: B.Tech Computer Science
`;

const PROMPT = (jd) => `You are a professional technical recruiter evaluating candidate fit.

Analyze how well Aman Kumar matches the following job description.
Use the attached resume PDF as the primary source of truth for his skills and experience.
The supplementary profile below provides extra context.

SUPPLEMENTARY PROFILE (use alongside resume):
${AMAN_PROFILE}

IMPORTANT RULES:
- Use the resume PDF as the main reference — it overrides the supplementary profile if there is any conflict.
- Current date is ${new Date().toISOString().slice(0,7)}. Calculate experience duration from dates in the resume to TODAY.
- Java expertise is DIRECTLY transferable to C# — do NOT list C# as a gap if Aman knows Java.
- Only list something as a gap if it is genuinely absent from the resume.

JOB DESCRIPTION:
${jd}

Return ONLY a valid JSON object (no markdown, no code blocks, no explanation). Use this exact structure:
{
  "score": <integer 0-100 representing overall match percentage>,
  "matched": [<array of 4-8 strings — specific skills/experiences Aman HAS that match the JD>],
  "gaps": [<array of 2-6 strings — things the JD requires that are genuinely absent, each ending with ": can learn in X weeks/months">],
  "summary": "<2-3 honest sentences summarizing fit, strengths for this role, and main gap>",
  "verdict": "<one of: Strong Match | Good Match | Moderate Match | Weak Match>"
}`;

const ScoreRing = ({ score }) => {
    const r = 48;
    const circ = 2 * Math.PI * r;
    const offset = circ - (score / 100) * circ;
    const color = score >= 70 ? '#22c55e' : score >= 45 ? '#f59e0b' : '#ef4444';

    return (
        <div className="relative flex items-center justify-center w-32 h-32">
            <svg className="-rotate-90 absolute" width="128" height="128">
                <circle cx="64" cy="64" r={r} fill="none" strokeWidth="7" stroke="#1e293b" />
                <motion.circle
                    cx="64" cy="64" r={r}
                    fill="none" strokeWidth="7"
                    stroke={color}
                    strokeLinecap="round"
                    strokeDasharray={circ}
                    initial={{ strokeDashoffset: circ }}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                />
            </svg>
            <div className="text-center z-10">
                <motion.div
                    className="text-3xl font-black leading-none"
                    style={{ color }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    {score}%
                </motion.div>
                <div className="text-[9px] text-foreground/40 uppercase tracking-widest mt-0.5">match</div>
            </div>
        </div>
    );
};

const verdictColor = {
    'Strong Match': 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
    'Good Match': 'text-blue-400 bg-blue-400/10 border-blue-400/30',
    'Moderate Match': 'text-amber-400 bg-amber-400/10 border-amber-400/30',
    'Weak Match': 'text-red-400 bg-red-400/10 border-red-400/30',
};

const JobMatcher = () => {
    const [jd, setJd] = useState('');
    const [result, setResult] = useState(null);
    const [status, setStatus] = useState('idle');

    const analyze = async () => {
        if (!jd.trim() || jd.trim().length < 30) return;
        setStatus('loading');
        setResult(null);

        try {
            const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

            // Fetch active resume PDF and convert to base64 safely (chunked to prevent call-stack overflow)
            let contents;
            try {
                const activeUrl = getResumeUrl();
                const pdfRes = await fetch(activeUrl);
                const pdfBuf = await pdfRes.arrayBuffer();
                const uint8 = new Uint8Array(pdfBuf);
                let binary = '';
                const chunkSize = 8192;
                for (let i = 0; i < uint8.length; i += chunkSize) {
                    binary += String.fromCharCode.apply(null, uint8.subarray(i, i + chunkSize));
                }
                const base64 = btoa(binary);
                contents = [
                    { inlineData: { mimeType: 'application/pdf', data: base64 } },
                    { text: PROMPT(jd) },
                ];
            } catch (pdfErr) {
                console.warn('PDF fetch or parse failed, falling back to text profile:', pdfErr);
                // Fallback to text-only if PDF fetch fails
                contents = [{ text: PROMPT(jd) }];
            }

            const res = await model.generateContent(contents);
            const raw = res.response.text().trim();
            const cleaned = raw.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
            const data = JSON.parse(cleaned);
            setResult(data);
            setStatus('done');
        } catch {
            setStatus('error');
        }
    };

    const reset = () => {
        setJd('');
        setResult(null);
        setStatus('idle');
    };

    return (
        <section id="job-matcher" className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />

            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-mono uppercase tracking-widest mb-6">
                        <Sparkles size={12} />
                        AI-Powered
                    </div>
                    <TypeWriterHeader
                        text="Job Fit Analyzer"
                        className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4"
                    />
                    <p className="text-foreground/50 max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
                        Paste any job description and get an instant AI analysis of how well Aman's profile matches — with a score, matched skills, and learning gaps.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">

                    {/* Input Panel */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-morphism rounded-3xl p-4 sm:p-6 border border-border/30"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
                                <Briefcase size={18} className="text-primary" />
                            </div>
                            <div>
                                <h3 className="font-bold text-sm">Paste Job Description</h3>
                                <p className="text-xs text-foreground/40">From any job board — LinkedIn, Naukri, Indeed, etc.</p>
                            </div>
                        </div>

                        <textarea
                            value={jd}
                            onChange={(e) => setJd(e.target.value)}
                            placeholder="Paste the full job description here...

e.g.:
We are looking for a Senior Backend Engineer with experience in Java, Spring Boot, microservices, and cloud infrastructure (AWS). Experience with Kafka or event-driven systems is a plus..."
                            rows={14}
                            className="w-full bg-surface/40 border border-border/40 rounded-2xl px-4 py-3 text-sm text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-primary/50 transition-colors resize-none font-mono leading-relaxed"
                        />

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4">
                            <span className="text-xs text-foreground/30 font-mono">{jd.length} chars</span>
                            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                                {(result || status === 'error') && (
                                    <button
                                        onClick={reset}
                                        className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border/50 text-foreground/50 hover:text-foreground text-sm transition-colors"
                                    >
                                        <RotateCcw size={14} />
                                        Reset
                                    </button>
                                )}
                                <button
                                    onClick={analyze}
                                    disabled={status === 'loading' || jd.trim().length < 30}
                                    className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl font-bold text-sm hover:scale-[1.03] active:scale-[0.97] transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed"
                                >
                                    {status === 'loading' ? (
                                        <><Loader size={16} className="animate-spin" /> Analyzing...</>
                                    ) : (
                                        <><Sparkles size={16} /> Analyze Fit</>
                                    )}
                                </button>
                            </div>
                        </div>
                    </motion.div>

                    {/* Results Panel */}
                    <div className="min-h-[260px] lg:min-h-[400px]">
                        <AnimatePresence mode="wait">
                            {status === 'idle' && (
                                <motion.div
                                    key="idle"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="h-full flex flex-col items-center justify-center py-20 text-center gap-4 border border-dashed border-border/30 rounded-3xl"
                                >
                                    <div className="w-16 h-16 rounded-2xl bg-surface/60 border border-border/30 flex items-center justify-center">
                                        <Briefcase size={28} className="text-foreground/20" />
                                    </div>
                                    <p className="text-foreground/30 text-sm max-w-xs">
                                        Results will appear here after you paste a job description and click <span className="text-foreground/50 font-semibold">Analyze Fit</span>.
                                    </p>
                                </motion.div>
                            )}

                            {status === 'loading' && (
                                <motion.div
                                    key="loading"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="h-full flex flex-col items-center justify-center py-20 gap-5 border border-dashed border-primary/20 rounded-3xl"
                                >
                                    <div className="relative">
                                        <div className="w-16 h-16 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
                                        <Sparkles size={18} className="text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-foreground/60 font-semibold">Analyzing job fit...</p>
                                        <p className="text-foreground/30 text-xs mt-1">Comparing against Aman's full profile</p>
                                    </div>
                                </motion.div>
                            )}

                            {status === 'error' && (
                                <motion.div
                                    key="error"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="h-full flex flex-col items-center justify-center py-20 gap-4 border border-dashed border-red-500/20 rounded-3xl"
                                >
                                    <p className="text-red-400 font-semibold">Analysis failed</p>
                                    <p className="text-foreground/30 text-sm text-center max-w-xs">Could not reach AI services. Check your connection and try again.</p>
                                </motion.div>
                            )}

                            {status === 'done' && result && (
                                <motion.div
                                    key="result"
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="glass-morphism rounded-3xl p-4 sm:p-6 border border-border/30 space-y-6"
                                >
                                    {/* Score + Verdict */}
                                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
                                        <ScoreRing score={result.score} />
                                        <div className="flex-1">
                                            <span className={`inline-block px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider mb-2 ${verdictColor[result.verdict] || verdictColor['Moderate Match']}`}>
                                                {result.verdict}
                                            </span>
                                            <p className="text-foreground/70 text-sm leading-relaxed">{result.summary}</p>
                                        </div>
                                    </div>

                                    <div className="h-px bg-border/20" />

                                    {/* Matched skills */}
                                    <div>
                                        <div className="flex items-center gap-2 mb-3">
                                            <CheckCircle size={15} className="text-emerald-400" />
                                            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">What he knows</span>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {result.matched?.map((item, i) => (
                                                <motion.span
                                                    key={i}
                                                    initial={{ opacity: 0, scale: 0.85 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    transition={{ delay: i * 0.05 }}
                                                    className="px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-emerald-300 text-xs font-medium"
                                                >
                                                    {item}
                                                </motion.span>
                                            ))}
                                        </div>
                                    </div>

                                    {result.gaps && result.gaps.length > 0 && (
                                        <>
                                            <div className="h-px bg-border/20" />

                                            {/* Gaps / Learning */}
                                            <div>
                                                <div className="flex items-center gap-2 mb-3">
                                                    <BookOpen size={15} className="text-amber-400" />
                                                    <span className="text-xs font-bold uppercase tracking-widest text-amber-400">What he can learn</span>
                                                </div>
                                                <div className="space-y-2">
                                                    {result.gaps.map((item, i) => (
                                                        <motion.div
                                                            key={i}
                                                            initial={{ opacity: 0, x: -10 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            transition={{ delay: 0.3 + i * 0.06 }}
                                                            className="flex items-start gap-2.5 text-xs text-foreground/60"
                                                        >
                                                            <span className="text-amber-400 mt-0.5 shrink-0">→</span>
                                                            {item}
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default JobMatcher;
