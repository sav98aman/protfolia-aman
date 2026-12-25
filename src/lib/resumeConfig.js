import { useState, useEffect } from 'react';

const STORAGE_KEY = 'aman_portfolio_resume_config';
export const DEFAULT_RESUME_URL = '/Aman-kumar-Resume.pdf?v=20261225';

/**
 * Get current resume configuration from localStorage or default
 */
export function getResumeConfig() {
    if (typeof window === 'undefined') {
        return {
            url: DEFAULT_RESUME_URL,
            source: 'default',
            filename: 'Aman-kumar-Resume.pdf',
            updatedAt: null,
        };
    }

    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return {
                url: DEFAULT_RESUME_URL,
                source: 'default',
                filename: 'Aman-kumar-Resume.pdf',
                updatedAt: null,
            };
        }
        const parsed = JSON.parse(raw);
        return {
            url: parsed.url || DEFAULT_RESUME_URL,
            source: parsed.source || 'custom',
            filename: parsed.filename || 'Aman-kumar-Resume.pdf',
            updatedAt: parsed.updatedAt || null,
        };
    } catch {
        return {
            url: DEFAULT_RESUME_URL,
            source: 'default',
            filename: 'Aman-kumar-Resume.pdf',
            updatedAt: null,
        };
    }
}

/**
 * Returns the currently active resume URL for downloads & viewers
 */
export function getResumeUrl() {
    return getResumeConfig().url;
}

/**
 * Save a custom cloud URL (e.g. Google Drive, Dropbox, Cloudinary, AWS S3, Supabase)
 */
export function setResumeCloudUrl(url, filename = 'Aman-kumar-Resume.pdf') {
    const config = {
        url: url.trim(),
        source: 'cloud_url',
        filename,
        updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    window.dispatchEvent(new Event('resume-updated'));
    return config;
}

/**
 * Save an uploaded PDF directly in browser storage as base64
 */
export function setResumeFile(file) {
    return new Promise((resolve, reject) => {
        if (!file) return reject(new Error('No file provided'));
        if (file.type !== 'application/pdf') {
            return reject(new Error('File must be a PDF document'));
        }

        const reader = new FileReader();
        reader.onload = () => {
            const dataUrl = reader.result;
            const config = {
                url: dataUrl,
                source: 'direct_upload',
                filename: file.name || 'Aman-kumar-Resume.pdf',
                updatedAt: new Date().toISOString(),
            };
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
                window.dispatchEvent(new Event('resume-updated'));
                resolve(config);
            } catch (err) {
                reject(new Error('Storage quota exceeded. For large PDFs, use a direct cloud URL instead.'));
            }
        };
        reader.onerror = () => reject(new Error('Failed to read PDF file'));
        reader.readAsDataURL(file);
    });
}

/**
 * Reset resume back to the bundled public folder default
 */
export function resetResumeToDefault() {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event('resume-updated'));
}

/**
 * React hook to subscribe to resume changes across any component
 */
export function useResume() {
    const [config, setConfig] = useState(getResumeConfig);

    useEffect(() => {
        const handleUpdate = () => {
            setConfig(getResumeConfig());
        };
        window.addEventListener('resume-updated', handleUpdate);
        window.addEventListener('storage', handleUpdate);
        return () => {
            window.removeEventListener('resume-updated', handleUpdate);
            window.removeEventListener('storage', handleUpdate);
        };
    }, []);

    return {
        resumeUrl: config.url,
        isCustom: config.source !== 'default',
        filename: config.filename,
        source: config.source,
        updatedAt: config.updatedAt,
        setCloudUrl: setResumeCloudUrl,
        uploadPdf: setResumeFile,
        resetDefault: resetResumeToDefault,
    };
}
