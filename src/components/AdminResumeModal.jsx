import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Lock, Shield, FileText, Upload, Link2, CheckCircle2,
    AlertCircle, RefreshCw, Eye, Download, X, KeyRound, Sparkles
} from 'lucide-react';
import { useResume, DEFAULT_RESUME_URL } from '../lib/resumeConfig';

// One-way cryptographic SHA-256 hashes of valid admin passcodes.
// Passcodes are never stored in plain-text anywhere in client bundles or source files.
const VALID_HASHES = [
    '3478f5633cf0080639c106933ba69901a5776ea8f727efa6f4a4e9751ec2935a',
    '8fcec4fcdb5591162069219912f233fc6b086f32724308db22fc3d02b775e00a',
    '4356c94e4380abcce058d7688e837d8f4591c8d844c63dbd6de597de7bfa0df1',
];

// Browser-native cryptographic hashing using Web Crypto API
async function hashPasscode(str) {
    if (!window.crypto?.subtle) {
        // Fallback simple hash for older environments
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = (hash << 5) - hash + str.charCodeAt(i);
            hash |= 0;
        }
        return hash.toString();
    }
    const encoder = new TextEncoder();
    const data = encoder.encode(str);
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

const AdminResumeModal = ({ isOpen, onClose }) => {
    const {
        resumeUrl,
        isCustom,
        filename,
        source,
        updatedAt,
        setCloudUrl,
        uploadPdf,
        resetDefault
    } = useResume();

    const [pin, setPin] = useState('');
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        return sessionStorage.getItem('aman_admin_auth') === 'true';
    });
    const [authError, setAuthError] = useState('');

    const [cloudInput, setCloudInput] = useState('');
    const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
    const [isUploading, setIsUploading] = useState(false);

    // Auto-clear notification after 4 seconds
    useEffect(() => {
        if (statusMsg.text) {
            const timer = setTimeout(() => setStatusMsg({ type: '', text: '' }), 4000);
            return () => clearTimeout(timer);
        }
    }, [statusMsg]);

        const handleLogin = async (e) => {
            e.preventDefault();
            const trimmed = pin.trim();
                if (!trimmed) return;

                try {
                    const inputHash = await hashPasscode(trimmed);
                    if (VALID_HASHES.includes(inputHash)) {
                        setIsAuthenticated(true);
                        sessionStorage.setItem('aman_admin_auth', 'true');
                        setAuthError('');
                    } else {
                        setAuthError('Invalid Security Passcode. Access denied.');
                    }
                } catch {
                    setAuthError('Authentication verification failed.');
                }
            };

            const handleSaveCloudUrl = (e) => {
                e.preventDefault();
                if (!cloudInput.trim()) return;

                let formattedUrl = cloudInput.trim();

                // Convenience: Auto-convert Google Drive view links to direct download links
                if (formattedUrl.includes('drive.google.com/file/d/')) {
                    const match = formattedUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
                    if (match && match[1]) {
                        formattedUrl = `https://drive.google.com/uc?export=download&id=${match[1]}`;
                    }
                }

                try {
                    setCloudUrl(formattedUrl, 'Aman-kumar-Resume.pdf');
                    setCloudInput('');
                    setStatusMsg({
                        type: 'success',
                        text: 'Cloud resume link saved successfully! Visitors will now download this version.'
                    });
                } catch (err) {
                    setStatusMsg({ type: 'error', text: err.message || 'Failed to save cloud URL.' });
                }
            };

            const handleFileUpload = async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;

                if (file.type !== 'application/pdf') {
                    setStatusMsg({ type: 'error', text: 'Only PDF files are supported.' });
                    return;
                }

                setIsUploading(true);
                setStatusMsg({ type: '', text: '' });

                try {
                    await uploadPdf(file);
                    setStatusMsg({
                        type: 'success',
                        text: `Resume "${file.name}" uploaded and activated instantly across all pages!`
                    });
                } catch (err) {
                    setStatusMsg({ type: 'error', text: err.message || 'Failed to upload PDF.' });
                } finally {
                    setIsUploading(false);
                    e.target.value = '';
                }
            };

            const handleReset = () => {
                if (window.confirm('Reset resume back to the default bundled PDF (/Aman-kumar-Resume.pdf)?')) {
                    resetDefault();
                    setStatusMsg({ type: 'success', text: 'Reverted to default bundled resume.' });
                }
            };

            if (!isOpen) return null;

            return (
                <AnimatePresence>
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-2xl bg-surface/95 border border-border/80 rounded-3xl p-4 sm:p-8 shadow-2xl max-h-[92dvh] overflow-y-auto custom-scrollbar font-sans text-foreground"
                        >
                            {/* Header bar */}
                            <div className="flex items-start sm:items-center justify-between gap-3 pb-4 border-b border-border/40 mb-5 sm:mb-6">
                                <div className="flex items-start sm:items-center gap-3 min-w-0">
                                    <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20 shrink-0">
                                        <Shield size={22} />
                                    </div>
                                    <div className="min-w-0">
                                        <h2 className="text-base sm:text-xl font-bold flex flex-wrap items-center gap-2">
                                            Admin Resume Control
                                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase">
                                                Private
                                            </span>
                                        </h2>
                                        <p className="text-xs text-foreground/50">
                                            Update your active portfolio resume anytime with zero code redeployments.
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-2 text-foreground/40 hover:text-foreground hover:bg-surface-lighter rounded-xl transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {!isAuthenticated ? (
                                /* PIN Authentication Screen */
                                <form onSubmit={handleLogin} className="py-8 text-center max-w-sm mx-auto space-y-5">
                                    <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-2">
                                        <Lock size={28} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold">Passcode Required</h3>
                                        <p className="text-xs text-foreground/50 mt-1">
                                            Enter your admin passcode to manage resume settings.
                                        </p>
                                    </div>

                                    <div className="relative">
                                        <KeyRound size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30" />
                                        <input
                                            type="password"
                                            value={pin}
                                            onChange={(e) => {
                                                setPin(e.target.value);
                                                setAuthError('');
                                            }}
                                            placeholder="Enter Passcode..."
                                            className="w-full bg-surface-lighter border border-border/60 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-primary transition-all font-mono"
                                            autoFocus
                                        />
                                    </div>

                                    {authError && (
                                        <p className="text-xs text-red-400 flex items-center justify-center gap-1.5 font-medium">
                                            <AlertCircle size={14} /> {authError}
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        className="w-full py-3 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl text-sm transition-all shadow-lg shadow-primary/25"
                                    >
                                        Unlock Control Panel
                                    </button>
                                </form>
                            ) : (
                                /* Authenticated Management Panel */
                                <div className="space-y-6">
                                    {/* Current Status Box */}
                                    <div className="glass-morphism p-4 rounded-2xl border border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="p-3 bg-primary/10 rounded-xl text-primary shrink-0">
                                                <FileText size={22} />
                                            </div>
                                            <div className="min-w-0">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="font-bold text-sm truncate max-w-full">{filename}</span>
                                                    {isCustom ? (
                                                        <span className="text-[10px] bg-accent/10 text-accent px-2 py-0.5 rounded-full border border-accent/20 font-mono">
                                                            {source === 'cloud_url' ? 'Cloud URL' : 'Uploaded PDF'}
                                                        </span>
                                                    ) : (
                                                        <span className="text-[10px] bg-foreground/10 text-foreground/60 px-2 py-0.5 rounded-full font-mono">
                                                            Default Bundled
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-xs text-foreground/40 mt-0.5">
                                                    {updatedAt ? `Last updated: ${new Date(updatedAt).toLocaleString()}` : 'Default public build copy'}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                                            <a
                                                href={resumeUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-3 py-1.5 glass hover:bg-surface-lighter rounded-lg text-xs font-medium flex items-center gap-1.5 text-foreground/80 hover:text-foreground transition-all"
                                            >
                                                <Eye size={13} /> Preview
                                            </a>
                                            <a
                                                href={resumeUrl}
                                                download={filename}
                                                className="px-3 py-1.5 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all"
                                            >
                                                <Download size={13} /> Test Download
                                            </a>
                                        </div>
                                    </div>

                                    {/* Notifications */}
                                    {statusMsg.text && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className={`p-3 rounded-xl text-xs font-medium flex items-center gap-2 border ${statusMsg.type === 'success'
                                                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                                                : 'bg-red-500/10 border-red-500/30 text-red-400'
                                                }`}
                                        >
                                            {statusMsg.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                                            <span>{statusMsg.text}</span>
                                        </motion.div>
                                    )}

                                    {/* Method A: Set Direct Cloud URL */}
                                    <form onSubmit={handleSaveCloudUrl} className="space-y-3">
                                        <label className="text-xs font-mono uppercase tracking-wider text-foreground/60 flex items-center gap-1.5">
                                            <Link2 size={14} className="text-primary" />
                                            Option 1: Set Remote Cloud Resume URL
                                        </label>
                                        <div className="flex flex-col sm:flex-row gap-2">
                                            <input
                                                type="url"
                                                value={cloudInput}
                                                onChange={(e) => setCloudInput(e.target.value)}
                                                placeholder="Paste direct PDF link (Google Drive, Cloudinary, AWS S3, Dropbox, Supabase...)"
                                                className="flex-1 min-w-0 bg-surface-lighter border border-border/50 rounded-xl px-4 py-2.5 text-base sm:text-xs text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary transition-all font-mono"
                                            />
                                            <button
                                                type="submit"
                                                className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-primary/20 whitespace-nowrap shrink-0"
                                            >
                                                Save Link
                                            </button>
                                        </div>
                                        <p className="text-[11px] text-foreground/40">
                                            💡 Tip: You can paste a Google Drive share link directly — it automatically converts into a direct download link.
                                        </p>
                                    </form>

                                    {/* Method B: Direct Browser Upload */}
                                    <div className="space-y-3 pt-2 border-t border-border/30">
                                        <label className="text-xs font-mono uppercase tracking-wider text-foreground/60 flex items-center gap-1.5">
                                            <Upload size={14} className="text-accent" />
                                            Option 2: Direct File Upload (.pdf)
                                        </label>
                                        <label className="border-2 border-dashed border-border/70 hover:border-accent/60 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer bg-surface/30 hover:bg-surface/50 transition-all text-center group">
                                            <input
                                                type="file"
                                                accept="application/pdf"
                                                onChange={handleFileUpload}
                                                className="hidden"
                                                disabled={isUploading}
                                            />
                                            <div className="p-3 bg-accent/10 rounded-xl text-accent mb-2 group-hover:scale-110 transition-transform">
                                                <Upload size={22} />
                                            </div>
                                            <span className="text-xs font-semibold text-foreground/80 group-hover:text-accent transition-colors">
                                                {isUploading ? 'Processing PDF...' : 'Click to browse or drop your new Resume PDF here'}
                                            </span>
                                            <span className="text-[10px] text-foreground/40 mt-1">
                                                Stores persistently in local storage & updates immediately across the site
                                            </span>
                                        </label>
                                    </div>

                                    {/* Reset to Default */}
                                    {isCustom && (
                                        <div className="pt-2 border-t border-border/30 flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-2">
                                            <span className="text-xs text-foreground/40">Custom resume is active.</span>
                                            <button
                                                onClick={handleReset}
                                                className="text-xs text-red-400 hover:text-red-300 underline underline-offset-4 flex items-center gap-1.5 transition-colors"
                                            >
                                                <RefreshCw size={12} /> Reset to Bundled PDF
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </motion.div>
                    </div>
                </AnimatePresence>
            );
        };

        export default AdminResumeModal;
