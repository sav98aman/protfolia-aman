import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { SYSTEM_INSTRUCTION, getSystemInstruction, STATIC_COMMANDS } from '../data/amanOS';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || '');

const Terminal = () => {
    const [history, setHistory] = useState([
        { type: 'system', content: 'Aman OS v3.0.0 initialized...' },
        { type: 'system', content: 'Type "help" to see available commands.' },
        { type: 'system', content: '🤖 AI ENABLED: Ask me anything about Aman\'s profile, skills, and experience!' },
    ]);
    const [input, setInput] = useState('');
    const [isThinking, setIsThinking] = useState(false);
    const scrollRef = useRef(null);

    const handleCommand = async (e) => {
        if (e.key !== 'Enter') return;

        const currentInput = input;
        const trimmedInput = currentInput.trim().toLowerCase();
        if (!trimmedInput) return;

        setHistory(prev => [...prev, { type: 'user', content: currentInput }]);
        setInput('');

        if (trimmedInput === 'clear') {
            setHistory([]);
            return;
        }

        if (trimmedInput === 'admin') {
            window.dispatchEvent(new CustomEvent('open-admin-portal'));
            setHistory(prev => [...prev, {
                type: 'system',
                content: '[Aman OS] Launching Admin Resume Control Portal...\nEnter your passcode in the admin modal.'
            }]);
            return;
        }

        if (STATIC_COMMANDS[trimmedInput]) {
            setHistory(prev => [...prev, { type: 'system', content: STATIC_COMMANDS[trimmedInput] }]);
            return;
        }

        setIsThinking(true);
        try {
            const model = genAI.getGenerativeModel({
                model: 'gemini-2.5-flash',
                systemInstruction: getSystemInstruction(),
            });
            const result = await model.generateContent(currentInput);
            setHistory(prev => [...prev, { type: 'system', content: result.response.text() }]);
        } catch (error) {
            console.error('AI Error:', error);
            setHistory(prev => [...prev, {
                type: 'system',
                content: '[Aman OS] Error: Could not reach AI services. Try a command like "help".',
            }]);
        } finally {
            setIsThinking(false);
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
            <div className="bg-surface px-4 py-2 flex items-center gap-2 border-b border-border/50">
                <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex-1 text-center text-foreground/40 text-xs flex items-center justify-center gap-2">
                    <TerminalIcon size={12} />
                    zsh — aman@portfolio {isThinking && '(AI Processing...)'}
                </div>
            </div>

            <div
                ref={scrollRef}
                className="p-4 sm:p-6 h-[250px] sm:h-[350px] overflow-y-auto space-y-2 custom-scrollbar"
            >
                {history.map((line, i) => (
                    <div
                        key={i}
                        className={line.type === 'user' ? 'text-emerald-400 font-semibold' : 'text-foreground/80 whitespace-pre-wrap'}
                    >
                        {line.type === 'user' && <span className="text-accent mr-2">➜ ~</span>}
                        {line.content}
                    </div>
                ))}

                {isThinking && (
                    <div className="text-foreground/50 animate-pulse">Aman OS is thinking...</div>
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
                        className="flex-1 bg-transparent border-none outline-none text-emerald-400 font-semibold caret-primary disabled:opacity-50"
                        placeholder={isThinking ? 'Wait for AI...' : 'Type a command or ask a question about Aman...'}
                    />
                </div>
            </div>
        </motion.div>
    );
};

export default Terminal;
