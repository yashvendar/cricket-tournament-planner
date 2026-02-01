import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatTimeRange(dateInput: Date | string): string {
    const date = new Date(dateInput);
    if (isNaN(date.getTime())) return "TBD|TBD";
    
    const datePart = date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
    });
    
    const timePart = date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });

    return `${datePart}|${timePart}`;
}

export function formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    })
}
