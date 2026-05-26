import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
    return twMerge(clsx(inputs))
}

// Returns "3+", "4+", etc. based on full years elapsed since startDate
export function getYearsOfExperience(startDate = new Date("2023-03-01")) {
    const now = new Date();
    const years = Math.floor(
        (now - startDate) / (1000 * 60 * 60 * 24 * 365.25)
    );
    return `${years}+`;
}
