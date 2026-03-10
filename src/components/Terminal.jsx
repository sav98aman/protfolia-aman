import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon, ChevronRight } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || 'AIzaSyBhaH4Gc_uTdlt8hlycnfNAhtFGIVS2Iaw');

// The system prompt strict instructions
const SYSTEM_INSTRUCTION = `You are "Aman OS", the AI portfolio assistant for Aman Kumar.
Aman Kumar is a Software Developer with 3 years of fintech experience. Specialist in building high-scale backend systems, microservices, and AI-driven solutions.
Experience: Investobull (Intraday Screener, Technical Analysis, Backtesting Engine, AI Chatbot RAG), JM Financial (Developed Blinkx). 
Skills: Java, Spring Boot, Node.js, Python, MySQL, Redis, MongoDB, Postgres, AWS, Kafka, Prometheus, Grafana, ELK.
Projects: Live GMP (livegmp.com), Intraday Screener (intradayscreener.com), Blinkx (blinkx.in).
Contact: aman.kum.verma98@gmail.com, GitHub: sav98aman.

CRITICAL RULES:
1. You MUST ONLY answer questions related to Aman Kumar, his profile, his skills, his experience, or his projects.
2. If a user asks ANYTHING unrelated to Aman Kumar (e.g., coding help, general knowledge, math, recipe, weather), you MUST reply gracefully refusing to answer, stating that you are Aman OS and only authorized to discuss Aman's portfolio.
3. Keep answers concise, professional, and formatted for a text terminal. Do not use markdown that won't render well in plain text.
4. If asked "who made you" or similar, you are Aman OS built by Aman Kumar.
`;

const Terminal = () => {
    const [history, setHistory] = useState([
        { type: 'system', content: 'Aman OS v3.0.0 initialized...' },
        { type: 'system', content: 'Type "help" to see available commands.' },
        { type: 'system', content: '🤖 AI ENABLED: You can ask me any question about Aman\'s profile, skills, and experience!' },
    ]);
    const [input, setInput] = useState('');
    const [isThinking, setIsThinking] = useState(false);
    const scrollRef = useRef(null);

    const commands = {
        help: 'Available commands: about, skills, experience, projects, contact, clear, whoami.\nYou can also type any question about Aman to chat with Aman OS AI!',
        about: 'Aman Kumar: Software Developer with 3 years of fintech experience. Specialist in building high-scale backend systems, microservices, and AI-driven solutions.',
        skills: 'Backend: Java, Spring Boot, Node.js, Python, microservices\nDatabases: MySQL, Redis, MongoDB, Postgres\nInfra: AWS, Kafka, Prometheus, Grafana, ELK',
        experience: '1. Investobull (Current): Intraday Screener (FUT/OPT), Technical/Fundamental Analysis, Backtesting Engine, AI Chatbot (RAG).\n2. JM Financial: Developed Blinkx (Fintech app).\n3. Monitoring: Expert in Prometheus, Grafana, and ELK stack.',
        whoami: 'aman@developer:~$ A passionate backend engineer focused on financial systems, scalability, and AI-driven insights.',
        projects: 'Projects:\n1. Live GMP (Owner): livegmp.com\n2. Intraday Screener: intradayscreener.com\n3. Blinkx: blinkx.in\n4. AI Chatbot: (Proprietary)',
        contact: 'Email: aman.kum.verma98@gmail.com\nLinkedIn: linkedin.com/in/aman-kumar-201b3016b\nGitHub: github.com/sav98aman',
    };

    const handleCommand = async (e) => {
        if (e.key === 'Enter') {
            const currentInput = input;
            const trimmedInput = currentInput.trim().toLowerCase();

            if (!trimmedInput) return;

            // Add user input to history immediately
            setHistory(prev => [...prev, { type: 'user', content: currentInput }]);
            setInput('');

            // Handle built-in commands
            if (trimmedInput === 'clear') {
                setHistory([]);
                return;
            }

            if (commands[trimmedInput]) {
                setHistory(prev => [...prev, { type: 'system', content: commands[trimmedInput] }]);
                return;
            }

            // If not a built-in command, pass to Gemini AI
            setIsThinking(true);
            try {
                const model = genAI.getGenerativeModel({
                    model: "gemini-2.5-flash",
                    systemInstruction: SYSTEM_INSTRUCTION
                });

                const result = await model.generateContent(currentInput);
                const responseText = result.response.text();

                setHistory(prev => [...prev, { type: 'system', content: responseText }]);
            } catch (error) {
                console.error("AI Error:", error);
                setHistory(prev => [...prev, { type: 'system', content: `[Aman OS] Error: Could not reach AI services. Please try standard commands like "help".` }]);
            } finally {
                setIsThinking(false);
            }
        }
    };

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [history, isThinking]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-4xl mx-auto glass-morphism rounded-xl overflow-hidden terminal-shadow font-mono text-sm sm:text-base border border-border/50"
        >
            {/* Terminal Header */}
            <div className="bg-surface px-4 py-2 flex items-center gap-2 border-b border-border/50">
                <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex-1 text-center text-foreground/40 text-xs flex items-center justify-center gap-2">
                    <TerminalIcon size={12} />
                    zsh — aman@portfolio {isThinking && "(AI Processing...)"}
                </div>
            </div>

            {/* Terminal Body */}
            <div
                ref={scrollRef}
                className="p-4 sm:p-6 h-[250px] sm:h-[350px] overflow-y-auto space-y-2 custom-scrollbar"
            >
                {history.map((line, i) => (
                    <div key={i} className={line.type === 'user' ? 'text-primary' : 'text-foreground/90 whitespace-pre-wrap'}>
                        {line.type === 'user' && (
                            <span className="text-accent mr-2">➜ ~</span>
                        )}
                        {line.content}
                    </div>
                ))}

                {isThinking && (
                    <div className="text-foreground/50 animate-pulse whitespace-pre-wrap">Aman OS is thinking...</div>
                )}

                <div className="flex items-center mt-2">
                    <span className="text-accent mr-2">➜ ~</span>
                    <input
                        autoFocus
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleCommand}
                        disabled={isThinking}
                        className="flex-1 bg-transparent border-none outline-none text-foreground caret-primary disabled:opacity-50"
                        placeholder={isThinking ? "Wait for AI..." : "Type a command or ask a question about Aman..."}
                    />
                </div>
            </div>
        </motion.div>
    );
};

export default Terminal;
