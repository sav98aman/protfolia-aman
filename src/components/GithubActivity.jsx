import React from 'react';
import { GitHubCalendar } from 'react-github-calendar';

const GithubActivity = () => {
    // Custom theme matching the portfolio's primary colors
    const explicitTheme = {
        light: ['#27272a', '#3b82f640', '#3b82f680', '#3b82f6c0', '#3b82f6'],
        dark: ['#27272a', '#3b82f640', '#3b82f680', '#3b82f6c0', '#3b82f6'],
    };

    return (
        <section className="py-16 sm:py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 sm:mb-12 gap-6">
                    <div className="flex-1">
                        <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Code <span className="text-gradient">Consistency</span></h2>
                        <p className="text-foreground/60 text-sm sm:text-base max-w-xl">
                            Consistently shipping high-quality code. This visualization represents my real-time daily commitment to technical excellence and system uptime on GitHub.
                        </p>
                    </div>
                </div>

                <div className="glass-morphism p-4 sm:p-8 rounded-2xl border-border/10 overflow-hidden flex flex-col items-center justify-center">
                    <div className="overflow-x-auto w-full flex justify-start md:justify-center custom-scrollbar pb-4">
                        <a href="https://github.com/sav98aman" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                            <GitHubCalendar
                                username="sav98aman"
                                blockSize={14}
                                blockMargin={4}
                                colorScheme="dark"
                                theme={explicitTheme}
                                fontSize={12}
                            />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GithubActivity;
