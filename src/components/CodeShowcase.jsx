import React from 'react';
import { motion } from 'framer-motion';

const CodeShowcase = () => {
    const codeSnippet = `
// Intraday Screener Grammar Engine
// Scalable Technical Analysis Parser

public class ScreenerParser {
    public QueryResult parse(String grammar) {
        // Tokenize custom trading grammar
        List<Token> tokens = lexer.tokenize(grammar);
        
        // Build AST for technical indicators
        Expression ast = parser.buildAST(tokens);
        
        // Execute against real-time market data
        return executor.evaluate(ast, marketStream);
    }
    
    // Example Grammar: 
    // "CLOSE > EMA(20) AND RSI(14) < 30"
}`;

    return (
        <section className="py-16 sm:py-24 bg-surface/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                    <div>
                        <div className="flex items-center gap-2 text-primary font-mono text-sm mb-4">
                            <span className="w-8 h-px bg-primary" />
                            Technical Depth
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-bold mb-5 sm:mb-6">Solving <span className="text-gradient">Complex Problems</span></h2>
                        <p className="text-foreground/60 text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
                            I specialize in building custom engines for complex financial data. At Investobull, I architected a <strong className="text-foreground font-semibold">custom grammar engine</strong> that allowed users to write technical strategies in plain English (LL-Parser based).
                        </p>

                        <div className="space-y-6">
                            {[
                                { title: 'High Performance', desc: 'Optimized for 100k+ concurrent strategy evaluations.' },
                                { title: 'Scalable Architecture', desc: 'Distributed processing using Kafka streams.' },
                                { title: 'Intent Recognition', desc: 'Advanced lexer for identifying market patterns.' }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                                    <div>
                                        <h4 className="font-bold text-foreground/90">{item.title}</h4>
                                        <p className="text-sm text-foreground/50">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative group"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur group-hover:blur-xl transition-all" />
                        <div className="relative glass-morphism rounded-2xl border-border/10 overflow-hidden">
                            <div className="bg-surface/50 px-6 py-3 border-b border-border/10 flex items-center justify-between">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                                </div>
                                <span className="text-[10px] font-mono text-foreground/30 uppercase">ScreenerParser.java</span>
                            </div>
                            <div className="p-4 sm:p-6 md:p-8 font-mono text-xs sm:text-sm overflow-x-auto text-foreground/80 leading-relaxed custom-scrollbar">
                                <pre>
                                    <code>{codeSnippet}</code>
                                </pre>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default CodeShowcase;
