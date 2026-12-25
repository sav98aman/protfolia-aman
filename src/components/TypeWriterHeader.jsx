import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const TypeWriterHeader = ({ text, className = "" }) => {
    const [displayText, setDisplayText] = useState('');
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            let i = 0;
            const timer = setInterval(() => {
                setDisplayText(text.substring(0, i));
                i++;
                if (i > text.length) clearInterval(timer);
            }, 100);
            return () => clearInterval(timer);
        }
    }, [isInView, text]);

    return (
        <div ref={ref} className={`font-mono break-words ${className}`}>
            <span className="text-primary mr-2">{'>'}</span>
            {displayText}
            <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-2 h-[0.8em] align-middle bg-primary ml-1"
            />
        </div>
    );
};

export default TypeWriterHeader;
