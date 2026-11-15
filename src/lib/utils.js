import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
    return twMerge(clsx(inputs))
}

/**
 * Dynamically computes experience metrics from March 2023 to the current moment.
 * Rule: If experience is greater than 3 years (e.g. 3 years 8 months), it rounds to 4 years.
 * If greater than 4 years, it rounds to 5 years.
 */
export function getExperienceStats(startDate = new Date("2023-03-01")) {
    const now = new Date();
    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    
    if (months < 0) {
        years--;
        months += 12;
    }

    const totalMonths = years * 12 + months;
    const decimalYears = (totalMonths / 12).toFixed(1);
    const detailed = months > 0 ? `${years} years and ${months} months` : `${years} years`;
    
    // Rounding rule: If years > 3 (has extra months), round up to 4 years; if > 4, round up to 5 years
    const roundedYears = months > 0 ? years + 1 : years;
    const formatted = `${roundedYears}+`;
    const label = `${roundedYears} years`;

    return {
        years,
        months,
        totalMonths,
        decimalYears,
        roundedYears,
        detailed,
        formatted,
        label,
        currentDateStr: now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    };
}

// Returns "4+", "5+", etc. based on dynamic rounding rule
export function getYearsOfExperience(startDate = new Date("2023-03-01")) {
    const { formatted } = getExperienceStats(startDate);
    return formatted;
}

// Returns exact "X years and Y months" dynamically
export function getDetailedExperience(startDate = new Date("2023-03-01")) {
    const { detailed } = getExperienceStats(startDate);
    return detailed;
}
