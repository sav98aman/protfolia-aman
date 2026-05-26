import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Linkedin, Github, Send, Paperclip, X, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import TypeWriterHeader from './TypeWriterHeader';

const contactLinks = [
    {
        name: 'Email',
        icon: <Mail className="text-primary" />,
        value: 'aman.kum.verma98@gmail.com',
        href: 'mailto:aman.kum.verma98@gmail.com',
    },
    {
        name: 'LinkedIn',
        icon: <Linkedin className="text-secondary" />,
        value: 'aman-kumar',
        href: 'https://www.linkedin.com/in/aman-kumar-201b3016b/',
    },
    {
        name: 'GitHub',
        icon: <Github className="text-foreground" />,
        value: 'sav98aman',
        href: 'https://github.com/sav98aman',
    },
];

const INITIAL = { name: '', email: '', subject: '', message: '' };

const Contact = () => {
    const [form, setForm] = useState(INITIAL);
    const [file, setFile] = useState(null);
    const [status, setStatus] = useState('idle'); // idle | loading | success | error
    const [errorMsg, setErrorMsg] = useState('');
    const fileRef = useRef(null);

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleFile = (e) => {
        const f = e.target.files[0];
        if (!f) return;
        if (f.size > 5 * 1024 * 1024) {
            setErrorMsg('File must be under 5 MB.');
            setStatus('error');
            return;
        }
        setFile(f);
        setStatus('idle');
    };

    const removeFile = () => {
        setFile(null);
        if (fileRef.current) fileRef.current.value = '';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.message) return;

        setStatus('loading');
        setErrorMsg('');

        try {
            const subject = encodeURIComponent(form.subject || '(No subject)');
            const body = encodeURIComponent(
                `From: ${form.name} <${form.email}>\n\n${form.message}${file ? `\n\n[Attachment: ${file.name}]` : ''}`
            );
            window.location.href = `mailto:aman.kum.verma98@gmail.com?subject=${subject}&body=${body}`;
            setStatus('success');
            setForm(INITIAL);
            removeFile();
        } catch (err) {
            console.error('Send error:', err);
            setErrorMsg('Could not open mail client. Email directly at aman.kum.verma98@gmail.com');
            setStatus('error');
        }
    };

    const isLoading = status === 'loading';

    return (
        <section id="contact" className="py-24 px-6 relative overflow-hidden bg-surface/10">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />

            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                    {/* Left — info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <TypeWriterHeader text="Let's Connect" className="text-4xl md:text-5xl font-extrabold mb-6" />
                        <p className="text-foreground/60 text-lg mb-12 max-w-lg leading-relaxed">
                            I'm always open to discussing new opportunities, technical architecture, or how to build
                            high-performance fintech systems. Reach out directly and I'll get back to you within 24 hours.
                        </p>

                        <div className="space-y-6">
                            {contactLinks.map((link, i) => (
                                <motion.a
                                    key={i}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ x: 10 }}
                                    className="flex items-center gap-6 group"
                                >
                                    <div className="p-4 bg-surface rounded-2xl border border-border/50 group-hover:border-primary/50 transition-colors shadow-lg">
                                        {link.icon}
                                    </div>
                                    <div>
                                        <div className="text-xs font-mono text-foreground/30 uppercase tracking-widest mb-1">{link.name}</div>
                                        <div className="text-lg font-bold text-foreground/80 group-hover:text-primary transition-colors">{link.value}</div>
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right — form */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-[2rem] blur-2xl" />
                        <div className="relative glass-morphism rounded-3xl p-8 md:p-10 border border-border/10 shadow-2xl">

                            <div className="mb-8">
                                <h3 className="text-2xl font-bold mb-1">Send a Message</h3>
                                <p className="text-foreground/40 text-sm">Fill the form — opens your mail app pre-filled and ready to send.</p>
                            </div>

                            <AnimatePresence mode="wait">
                                {status === 'success' ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="flex flex-col items-center justify-center py-12 text-center gap-4"
                                    >
                                        <CheckCircle className="text-emerald-400" size={48} />
                                        <p className="text-xl font-bold text-emerald-400">Mail Client Opened!</p>
                                        <p className="text-foreground/50 text-sm">Your message is pre-filled — just hit Send.</p>
                                        <button
                                            onClick={() => setStatus('idle')}
                                            className="mt-4 text-xs text-foreground/40 hover:text-primary underline underline-offset-2 transition-colors"
                                        >
                                            Send another
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key="form"
                                        onSubmit={handleSubmit}
                                        className="space-y-4"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                    >
                                        {/* Name + Email row */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-xs font-mono text-foreground/40 uppercase tracking-widest mb-1.5 block">Name *</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={form.name}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder="Jane Smith"
                                                    className="w-full bg-surface/60 border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-primary/60 transition-colors"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-mono text-foreground/40 uppercase tracking-widest mb-1.5 block">Email *</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={form.email}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder="jane@company.com"
                                                    className="w-full bg-surface/60 border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-primary/60 transition-colors"
                                                />
                                            </div>
                                        </div>

                                        {/* Subject */}
                                        <div>
                                            <label className="text-xs font-mono text-foreground/40 uppercase tracking-widest mb-1.5 block">Subject</label>
                                            <input
                                                type="text"
                                                name="subject"
                                                value={form.subject}
                                                onChange={handleChange}
                                                placeholder="Opportunity / Collaboration / Query"
                                                className="w-full bg-surface/60 border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-primary/60 transition-colors"
                                            />
                                        </div>

                                        {/* Message */}
                                        <div>
                                            <label className="text-xs font-mono text-foreground/40 uppercase tracking-widest mb-1.5 block">Message *</label>
                                            <textarea
                                                name="message"
                                                value={form.message}
                                                onChange={handleChange}
                                                required
                                                rows={4}
                                                placeholder="Hi Aman, I'd like to discuss..."
                                                className="w-full bg-surface/60 border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-primary/60 transition-colors resize-none"
                                            />
                                        </div>

                                        {/* File attachment */}
                                        <div>
                                            <label className="text-xs font-mono text-foreground/40 uppercase tracking-widest mb-1.5 block">Attachment <span className="normal-case">(optional, max 5 MB)</span></label>
                                            {file ? (
                                                <div className="flex items-center gap-3 px-4 py-3 bg-surface/60 border border-primary/30 rounded-xl">
                                                    <Paperclip size={14} className="text-primary shrink-0" />
                                                    <span className="text-sm text-foreground/80 truncate flex-1">{file.name}</span>
                                                    <span className="text-xs text-foreground/30">{(file.size / 1024).toFixed(0)} KB</span>
                                                    <button type="button" onClick={removeFile} className="text-foreground/30 hover:text-red-400 transition-colors">
                                                        <X size={14} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <button
                                                    type="button"
                                                    onClick={() => fileRef.current?.click()}
                                                    className="w-full flex items-center gap-3 px-4 py-3 bg-surface/60 border border-dashed border-border/50 rounded-xl text-sm text-foreground/30 hover:border-primary/50 hover:text-primary/60 transition-colors"
                                                >
                                                    <Paperclip size={14} />
                                                    Click to attach a file
                                                </button>
                                            )}
                                            <input
                                                ref={fileRef}
                                                type="file"
                                                onChange={handleFile}
                                                className="hidden"
                                            />
                                        </div>

                                        {/* Error message */}
                                        {status === 'error' && (
                                            <div className="flex items-start gap-2 text-red-400 text-xs">
                                                <AlertCircle size={14} className="shrink-0 mt-0.5" />
                                                {errorMsg}
                                            </div>
                                        )}

                                        {/* Submit */}
                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className="w-full py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
                                        >
                                            {isLoading ? (
                                                <><Loader size={18} className="animate-spin" /> Sending...</>
                                            ) : (
                                                <><Send size={18} /> Send Message</>
                                            )}
                                        </button>

                                        {/* Socials fallback */}
                                        <div className="text-center py-2 text-foreground/20 font-mono text-xs">
                                            ——  OR CONNECT VIA SOCIALS  ——
                                        </div>
                                        <div className="flex gap-4">
                                            <a href="https://www.linkedin.com/in/aman-kumar-201b3016b/" target="_blank" rel="noopener noreferrer"
                                                className="flex-1 py-3 bg-surface border border-border/50 rounded-xl flex items-center justify-center gap-2 text-foreground/60 hover:text-secondary hover:border-secondary/30 transition-all font-bold text-sm">
                                                <Linkedin size={18} /> LinkedIn
                                            </a>
                                            <a href="https://github.com/sav98aman" target="_blank" rel="noopener noreferrer"
                                                className="flex-1 py-3 bg-surface border border-border/50 rounded-xl flex items-center justify-center gap-2 text-foreground/60 hover:text-foreground hover:border-foreground/30 transition-all font-bold text-sm">
                                                <Github size={18} /> GitHub
                                            </a>
                                        </div>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
