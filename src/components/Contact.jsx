import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Mail, Linkedin, Github, Send, Paperclip, X,
    CheckCircle, AlertCircle, Loader, Copy, Check, ExternalLink, Code2
} from 'lucide-react';
import TypeWriterHeader from './TypeWriterHeader';

const contactLinks = [
    {
        name: 'Email',
        icon: <Mail className="text-primary" />,
        value: 'aman.kum.verma98@gmail.com',
        href: 'mailto:aman.kum.verma98@gmail.com',
        copyValue: 'aman.kum.verma98@gmail.com',
    },
    {
        name: 'LinkedIn',
        icon: <Linkedin className="text-secondary" />,
        value: 'aman-kumar',
        href: 'https://www.linkedin.com/in/aman-kumar-201b3016b/',
        copyValue: 'https://www.linkedin.com/in/aman-kumar-201b3016b/',
    },
    {
        name: 'GitHub',
        icon: <Github className="text-foreground" />,
        value: 'sav98aman',
        href: 'https://github.com/sav98aman',
        copyValue: 'https://github.com/sav98aman',
    },
    {
        name: 'LeetCode',
        icon: <Code2 className="text-amber-400" />,
        value: 'AMAN9852',
        href: 'https://leetcode.com/u/AMAN9852/',
        copyValue: 'https://leetcode.com/u/AMAN9852/',
    },
];

const INITIAL = { name: '', email: '', subject: '', message: '' };

const Contact = () => {
    const [form, setForm] = useState(INITIAL);
    const [file, setFile] = useState(null);
    const [status, setStatus] = useState('idle'); // idle | loading | success | error
    const [errorMsg, setErrorMsg] = useState('');
    const [copiedKey, setCopiedKey] = useState('');
    const [sentViaApi, setSentViaApi] = useState(false);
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

    const copyToClipboard = (e, key, value) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        navigator.clipboard.writeText(value);
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(''), 2500);
    };

    const copyEmailAddress = (e) => {
        copyToClipboard(e, 'Email', 'aman.kum.verma98@gmail.com');
    };

    const openGmailWeb = () => {
        const subject = encodeURIComponent(form.subject || `Message from ${form.name}`);
        const body = encodeURIComponent(
            `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
        );
        window.open(
            `https://mail.google.com/mail/?view=cm&fs=1&to=aman.kum.verma98@gmail.com&su=${subject}&body=${body}`,
            '_blank'
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.message) return;

        setStatus('loading');
        setErrorMsg('');
        setSentViaApi(false);

        // 1. Try Web3Forms if valid key is supplied
        const web3Key = import.meta.env.VITE_WEB3FORMS_KEY;
        const hasValidKey = web3Key && web3Key !== 'your_access_key_here';

        if (hasValidKey) {
            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                    body: JSON.stringify({
                        access_key: web3Key,
                        name: form.name,
                        email: form.email,
                        subject: form.subject || `New Portfolio Message from ${form.name}`,
                        message: `${form.message}${file ? `\n\n[Attachment: ${file.name}]` : ''}`,
                        from_name: 'Aman Portfolio Contact Form',
                    }),
                });

                const data = await response.json();
                if (data.success) {
                    setSentViaApi(true);
                    setStatus('success');
                    setForm(INITIAL);
                    removeFile();
                    return;
                }
            } catch (apiErr) {
                console.warn('Web3Forms submission failed, trying direct formsubmit:', apiErr);
            }
        }

        // 2. Direct AJAX submission straight to Aman's email via FormSubmit (No redirection)
        try {
            const fsResponse = await fetch('https://formsubmit.co/ajax/aman.kum.verma98@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: form.name,
                    email: form.email,
                    _subject: form.subject || `Portfolio Message from ${form.name}`,
                    message: `${form.message}${file ? `\n\n[Attachment: ${file.name}]` : ''}`,
                    _replyto: form.email,
                    _template: 'table'
                })
            });

            const fsData = await fsResponse.json();
            if (fsResponse.ok && (fsData.success === 'true' || fsData.success === true || fsData.message)) {
                setSentViaApi(true);
                setStatus('success');
                setForm(INITIAL);
                removeFile();
                return;
            }
        } catch (fsErr) {
            console.warn('FormSubmit AJAX attempt encountered network error:', fsErr);
        }

        // 3. Fallback: If network or browser extensions block AJAX, open pre-filled Gmail Web
        try {
            openGmailWeb();
            setStatus('success');
            setSentViaApi(false);
        } catch (err) {
            console.error('Mail open error:', err);
            setErrorMsg('Network blocked direct submission. Please email directly at aman.kum.verma98@gmail.com');
            setStatus('error');
        }
    };

    const isLoading = status === 'loading';

    return (
        <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden bg-surface/10">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />

            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

                    {/* Left — info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <TypeWriterHeader text="Let's Connect" className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-5 sm:mb-6" />
                        <p className="text-foreground/60 text-base sm:text-lg mb-8 sm:mb-10 max-w-lg leading-relaxed">
                            I'm open to discussing new opportunities, distributed backend architectures, and
                            high-performance fintech systems. Reach out directly and I'll get back to you within 24 hours.
                        </p>

                        <div className="space-y-3 sm:space-y-4">
                            {contactLinks.map((link, i) => (
                                <div key={i} className="flex items-center justify-between gap-2 p-3 sm:p-4 bg-surface/60 rounded-2xl border border-border/50 hover:border-primary/50 transition-all shadow-md group">
                                    <a
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2.5 sm:gap-4 flex-1 min-w-0"
                                    >
                                        <div className="p-2.5 sm:p-3 bg-surface rounded-xl border border-border/40 group-hover:border-primary/40 text-foreground group-hover:scale-110 transition-all shrink-0">
                                            {link.icon}
                                        </div>
                                        <div className="min-w-0">
                                            <div className="text-[10px] font-mono text-foreground/40 uppercase tracking-widest">{link.name}</div>
                                            <div className="text-xs sm:text-base font-bold text-foreground/80 group-hover:text-primary transition-colors truncate">{link.value}</div>
                                        </div>
                                    </a>

                                    <button
                                        onClick={(e) => copyToClipboard(e, link.name, link.copyValue)}
                                        title={`Copy ${link.name} to clipboard`}
                                        className="px-2.5 sm:px-3 py-1.5 glass hover:bg-surface-lighter rounded-lg text-[11px] sm:text-xs font-mono text-foreground/60 hover:text-primary transition-colors flex items-center gap-1 sm:gap-1.5 shrink-0 ml-1 sm:ml-3"
                                    >
                                        {copiedKey === link.name ? (
                                            <><Check size={13} className="text-emerald-400" /> Copied!</>
                                        ) : (
                                            <><Copy size={13} /> Copy</>
                                        )}
                                    </button>
                                </div>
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
                        <div className="relative glass-morphism rounded-3xl p-5 sm:p-8 md:p-10 border border-border/10 shadow-2xl">

                            <div className="mb-8">
                                <h3 className="text-2xl font-bold mb-1">Send a Message</h3>
                                <p className="text-foreground/40 text-sm">
                                    Send directly to Aman's inbox or connect via instant webmail.
                                </p>
                            </div>

                            <AnimatePresence mode="wait">
                                {status === 'success' ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="flex flex-col items-center justify-center py-10 text-center gap-4"
                                    >
                                        <CheckCircle className="text-emerald-400" size={48} />
                                        <p className="text-xl font-bold text-emerald-400">
                                            {sentViaApi ? 'Message Sent Successfully!' : 'Mail Composer Opened!'}
                                        </p>
                                        <p className="text-foreground/60 text-sm max-w-sm">
                                            {sentViaApi
                                                ? 'Thank you! Your message was delivered to Aman. He will respond within 24 hours.'
                                                : 'Your message has been pre-filled in Gmail. If the window did not open, click the button below.'}
                                        </p>

                                        <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
                                            <button
                                                onClick={openGmailWeb}
                                                className="px-5 py-2.5 bg-primary/20 text-primary border border-primary/30 rounded-xl text-xs font-bold hover:bg-primary/30 transition-all flex items-center gap-2"
                                            >
                                                <ExternalLink size={14} /> Open in Gmail Web
                                            </button>
                                            <button
                                                onClick={copyEmailAddress}
                                                className="px-5 py-2.5 glass rounded-xl text-xs font-medium hover:bg-surface-lighter transition-all flex items-center gap-2"
                                            >
                                                {copiedKey === 'Email' ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                                                {copiedKey === 'Email' ? 'Email Copied!' : 'Copy Email Address'}
                                            </button>
                                        </div>

                                        <button
                                            onClick={() => setStatus('idle')}
                                            className="mt-4 text-xs text-foreground/40 hover:text-primary underline underline-offset-2 transition-colors"
                                        >
                                            Send another message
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
                                                placeholder="Opportunity / Collaboration / System Design"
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
                                                placeholder="Hi Aman, I saw your backend & fintech portfolio..."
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

                                        {/* Submit Button */}
                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className="w-full py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
                                        >
                                            {isLoading ? (
                                                <><Loader size={18} className="animate-spin" /> Sending...</>
                                            ) : (
                                                <><Send size={18} /> Send Message Directly</>
                                            )}
                                        </button>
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
