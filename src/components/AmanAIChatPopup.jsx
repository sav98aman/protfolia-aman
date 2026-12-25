import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    MessageSquare, X, Send, Sparkles, Bot, RotateCcw,
    ChevronDown, ArrowRight, User, Check, ExternalLink
} from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { getSystemInstruction, STATIC_COMMANDS } from '../data/amanOS';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || '');

const SAMPLE_PROMPTS = [
    { label: "Why should our team hire you as a Backend Engineer?", icon: "💼" },
    { label: "Tell me about your role at Accenture & the AIB banking project", icon: "🏦" },
    { label: "Tell me about your Investobull trading platform & broker tools", icon: "📈" },
    { label: "What is your tech stack & LeetCode problem-solving record?", icon: "⚡" },
    { label: "How did you reduce API response latency by 30%?", icon: "🚀" }
];

/**
 * Formats AI messages with bold text, clean bullets, styled codes, and clickable emails,
 * preventing raw unrendered markdown asterisks (**bold**) from displaying.
 */
const FormattedMessage = ({ text, isTyping }) => {
    if (!text && isTyping) {
        return <span className="inline-block w-1.5 h-3.5 bg-primary animate-pulse align-middle" />;
    }
    if (!text) return null;

    const lines = text.split('\n');

    return (
        <div className="space-y-1.5 leading-relaxed">
            {lines.map((line, idx) => {
                const trimmed = line.trim();
                if (!trimmed) return <div key={idx} className="h-1" />;

                const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('* ');
                const rawContent = isBullet ? trimmed.slice(2) : line;

                const tokens = [];
                const regex = /(\*\*.*?\*\*|`.*?`|->\s*[\w.-]+@[\w.-]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
                let lastIndex = 0;
                let match;
                let key = 0;

                while ((match = regex.exec(rawContent)) !== null) {
                    if (match.index > lastIndex) {
                        tokens.push(<span key={key++}>{rawContent.slice(lastIndex, match.index)}</span>);
                    }
                    const token = match[0];
                    if (token.startsWith('**') && token.endsWith('**')) {
                        tokens.push(
                            <strong key={key++} className="font-bold text-foreground">
                                {token.slice(2, -2)}
                            </strong>
                        );
                    } else if (token.startsWith('`') && token.endsWith('`')) {
                        tokens.push(
                            <code key={key++} className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-surface border border-border/50 text-accent font-medium">
                                {token.slice(1, -1)}
                            </code>
                        );
                    } else if (token.includes('@')) {
                        const email = token.replace(/^->\s*/, '');
                        tokens.push(
                            <a
                                key={key++}
                                href={`mailto:${email}`}
                                className="text-primary hover:underline font-mono inline-flex items-center gap-1 font-semibold"
                            >
                                {token.startsWith('->') ? '➜ ' : ''}{email}
                            </a>
                        );
                    }
                    lastIndex = regex.lastIndex;
                }

                if (lastIndex < rawContent.length) {
                    tokens.push(<span key={key++}>{rawContent.slice(lastIndex)}</span>);
                }

                const isLastLine = idx === lines.length - 1;

                if (isBullet) {
                    return (
                        <div key={idx} className="flex items-start gap-2 text-foreground/90 pl-1 my-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                            <div className="flex-1">
                                {tokens}
                                {isTyping && isLastLine && (
                                    <span className="inline-block w-1.5 h-3.5 bg-primary ml-1 animate-pulse align-middle" />
                                )}
                            </div>
                        </div>
                    );
                }

                return (
                    <div key={idx} className="text-foreground/90">
                        {tokens}
                        {isTyping && isLastLine && (
                            <span className="inline-block w-1.5 h-3.5 bg-primary ml-1 animate-pulse align-middle" />
                        )}
                    </div>
                );
            })}
        </div>
    );
};

const AmanAIChatPopup = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [showTooltip, setShowTooltip] = useState(true);
    const [history, setHistory] = useState([
        {
            type: 'system',
            content: "👋 Hi! I'm Aman. Ask me anything about my backend & banking microservices at Accenture, my fintech trading platforms at Investobull, or how I can help your team scale!"
        }
    ]);
    const [input, setInput] = useState('');
    const [isThinking, setIsThinking] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef(null);
    const inputRef = useRef(null);
    const typingIntervalRef = useRef(null);

    // Listen for custom events to open the chat with an optional prefilled prompt
    useEffect(() => {
        const handleOpenEvent = (e) => {
            setIsOpen(true);
            setShowTooltip(false);
            if (e.detail?.prompt) {
                sendMessage(e.detail.prompt);
            }
        };

        window.addEventListener('open-ai-chat', handleOpenEvent);
        return () => window.removeEventListener('open-ai-chat', handleOpenEvent);
    }, []);

    // Auto-scroll to bottom of chat
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [history, isThinking, isTyping, isOpen]);

    // Focus input on open
    useEffect(() => {
        if (isOpen && inputRef.current) {
            setTimeout(() => inputRef.current?.focus(), 300);
        }
    }, [isOpen]);

    // Cleanup typing timer on unmount
    useEffect(() => {
        return () => {
            if (typingIntervalRef.current) clearInterval(typingIntervalRef.current);
        };
    }, []);

    // Smooth Typewriter Streaming Effect
    const streamTypewriter = (fullText) => {
        if (typingIntervalRef.current) clearInterval(typingIntervalRef.current);

        setIsTyping(true);
        setHistory(prev => [...prev, { type: 'system', content: '' }]);

        let charIndex = 0;
        const totalChars = fullText.length;
        const step = totalChars > 400 ? 4 : totalChars > 200 ? 3 : 2;

        typingIntervalRef.current = setInterval(() => {
            charIndex += step;
            if (charIndex >= totalChars) {
                charIndex = totalChars;
                clearInterval(typingIntervalRef.current);
                typingIntervalRef.current = null;
                setIsTyping(false);
            }

            const currentText = fullText.slice(0, charIndex);
            setHistory(prev => {
                const next = [...prev];
                if (next.length > 0) {
                    next[next.length - 1] = {
                        ...next[next.length - 1],
                        content: currentText,
                    };
                }
                return next;
            });
        }, 12);
    };

    const sendMessage = async (userText) => {
        const text = (userText || input).trim();
        if (!text || isThinking || isTyping) return;

        setInput('');
        setHistory(prev => [...prev, { type: 'user', content: text }]);

        const lower = text.toLowerCase();

        // Handle clear
        if (lower === 'clear') {
            if (typingIntervalRef.current) clearInterval(typingIntervalRef.current);
            setHistory([]);
            return;
        }

        // Handle admin
        if (lower === 'admin') {
            window.dispatchEvent(new CustomEvent('open-admin-portal'));
            streamTypewriter('[Aman] Launching Admin Resume Control Portal...\nEnter your passcode in the admin modal.');
            return;
        }

        // Handle static commands
        if (STATIC_COMMANDS[lower]) {
            streamTypewriter(STATIC_COMMANDS[lower]);
            return;
        }

        // Query Gemini AI with dynamic first-person system instruction
        setIsThinking(true);
        try {
            const model = genAI.getGenerativeModel({
                model: 'gemini-2.5-flash',
                systemInstruction: getSystemInstruction(),
            });
            const result = await model.generateContent(text);
            const reply = result.response.text();
            setIsThinking(false);
            streamTypewriter(reply);
        } catch (error) {
            console.error('AI Error:', error);
            setIsThinking(false);
            streamTypewriter(
                "Could not reach my AI service right now. You can try commands like 'experience', 'projects', 'skills', or 'contact' to see my background!"
            );
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        sendMessage();
    };

    const handleClear = () => {
        if (typingIntervalRef.current) clearInterval(typingIntervalRef.current);
        setIsTyping(false);
        setIsThinking(false);
        setHistory([
            {
                type: 'system',
                content: "Chat cleared. What else would you like to discuss with me?"
            }
        ]);
    };

    return (
        <div className="fixed bottom-20 right-4 sm:bottom-20 sm:right-6 z-50 flex flex-col items-end pointer-events-auto">
            {/* Pop-up Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 30, scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                        className="mb-3 sm:mb-4 w-[calc(100vw-2rem)] sm:w-[440px] h-[min(560px,calc(100dvh-9.5rem))] sm:h-[580px] sm:max-h-[calc(100dvh-10rem)] glass-morphism bg-surface/95 rounded-3xl border border-border/80 shadow-2xl flex flex-col overflow-hidden text-foreground"
                    >
                        {/* Header */}
                        <div className="px-5 py-4 bg-surface/90 border-b border-border/40 flex items-center justify-between shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                                        <Bot size={20} />
                                    </div>
                                    <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 border-2 border-surface rounded-full" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm leading-tight flex items-center gap-1.5">
                                        Aman Kumar
                                        <span className="text-[9px] font-mono px-1.5 py-0.2 bg-primary/10 text-primary rounded-full border border-primary/20">
                                            Online
                                        </span>
                                    </h3>
                                    <p className="text-[11px] text-foreground/50 flex items-center gap-1">
                                        {isThinking || isTyping ? (
                                            <span className="text-primary font-medium animate-pulse flex items-center gap-1">
                                                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                                                Aman is replying...
                                            </span>
                                        ) : (
                                            "Discuss architecture, banking microservices & fit"
                                        )}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-1">
                                <button
                                    onClick={handleClear}
                                    title="Reset chat"
                                    className="p-1.5 text-foreground/40 hover:text-foreground rounded-lg hover:bg-surface-lighter transition-colors"
                                >
                                    <RotateCcw size={15} />
                                </button>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    title="Close chat"
                                    className="p-1.5 text-foreground/40 hover:text-foreground rounded-lg hover:bg-surface-lighter transition-colors"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Messages Body */}
                        <div
                            ref={scrollRef}
                            className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs sm:text-sm custom-scrollbar"
                        >
                            {history.map((msg, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex gap-2.5 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    {msg.type === 'system' && (
                                        <div className="w-6 h-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5 border border-primary/20">
                                            <Sparkles size={12} />
                                        </div>
                                    )}

                                    <div
                                        className={`max-w-[88%] sm:max-w-[85%] rounded-2xl px-3.5 sm:px-4 py-2.5 leading-relaxed break-words overflow-hidden ${msg.type === 'user'
                                            ? 'bg-primary text-white font-medium rounded-tr-sm shadow-md shadow-primary/20 whitespace-pre-wrap'
                                            : 'bg-surface-lighter/80 text-foreground/90 border border-border/40 rounded-tl-sm'
                                            }`}
                                    >
                                        {msg.type === 'user' ? (
                                            msg.content
                                        ) : (
                                            <FormattedMessage
                                                text={msg.content}
                                                isTyping={isTyping && idx === history.length - 1}
                                            />
                                        )}
                                    </div>
                                </motion.div>
                            ))}

                            {/* Thinking state: "Aman is replying..." */}
                            {isThinking && (
                                <motion.div
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex gap-2.5 items-center text-xs py-1"
                                >
                                    <div className="w-6 h-6 rounded-lg bg-primary/15 text-primary flex items-center justify-center shrink-0 border border-primary/20">
                                        <Bot size={12} className="animate-spin" />
                                    </div>
                                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-lighter border border-border/40 text-primary font-mono text-xs shadow-sm">
                                        <span>Aman is replying</span>
                                        <div className="flex gap-1">
                                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]" />
                                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]" />
                                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" />
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {/* Clickable Sample Prompts (Shown when history is short) */}
                            {history.length <= 2 && !isThinking && !isTyping && (
                                <div className="pt-2">
                                    <p className="text-[10px] font-mono text-foreground/40 uppercase tracking-wider mb-2">
                                        Suggested Questions to Discuss:
                                    </p>
                                    <div className="flex flex-col gap-1.5">
                                        {SAMPLE_PROMPTS.map((prompt, i) => (
                                            <button
                                                key={i}
                                                onClick={() => sendMessage(prompt.label)}
                                                className="text-left px-3 py-2 rounded-xl bg-surface/60 hover:bg-surface-lighter border border-border/40 hover:border-primary/40 text-xs text-foreground/75 hover:text-foreground transition-all flex items-center justify-between group"
                                            >
                                                <span className="flex items-center gap-2">
                                                    <span>{prompt.icon}</span>
                                                    <span>{prompt.label}</span>
                                                </span>
                                                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 text-primary transition-all" />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input Footer */}
                        <form
                            onSubmit={handleSubmit}
                            className="p-3 bg-surface/90 border-t border-border/40 flex items-center gap-2 shrink-0"
                        >
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder={isThinking || isTyping ? "Aman is replying..." : "Ask Aman a question..."}
                                disabled={isThinking || isTyping}
                                className="flex-1 bg-surface-lighter/70 border border-border/60 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-foreground placeholder:text-foreground/35 focus:outline-none focus:border-primary transition-all disabled:opacity-50"
                            />
                            <button
                                type="submit"
                                disabled={isThinking || isTyping || !input.trim()}
                                className="p-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl transition-all disabled:opacity-40 disabled:scale-100 shadow-md shadow-primary/20 hover:scale-105 active:scale-95"
                            >
                                <Send size={15} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Trigger Button with Greeting Bubble */}
            <div className="flex items-center gap-3">
                {/* Tooltip bubble */}
                <AnimatePresence>
                    {!isOpen && showTooltip && (
                        <motion.div
                            initial={{ opacity: 0, x: 10, scale: 0.9 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="hidden sm:flex items-center gap-2 px-3.5 py-2 glass-morphism rounded-2xl border border-primary/30 shadow-xl text-xs text-foreground/90 font-medium cursor-pointer"
                            onClick={() => {
                                setIsOpen(true);
                                setShowTooltip(false);
                            }}
                        >
                            <span>👋 Chat with Aman! <span className="text-primary font-bold">(Ask why hire him)</span></span>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowTooltip(false);
                                }}
                                className="text-foreground/30 hover:text-foreground ml-1"
                            >
                                <X size={12} />
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Primary Floating Action Button */}
                <motion.button
                    onClick={() => {
                        setIsOpen(!isOpen);
                        setShowTooltip(false);
                    }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    className="relative p-4 rounded-full bg-gradient-to-r from-primary to-accent text-white shadow-xl shadow-primary/30 flex items-center justify-center transition-all group"
                >
                    {isOpen ? (
                        <ChevronDown size={24} />
                    ) : (
                        <>
                            <Bot size={24} className="group-hover:rotate-12 transition-transform" />
                            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border-2 border-background rounded-full animate-ping" />
                            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border-2 border-background rounded-full" />
                        </>
                    )}
                </motion.button>
            </div>
        </div>
    );
};

export default AmanAIChatPopup;
