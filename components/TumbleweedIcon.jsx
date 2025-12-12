import React from "react";

export default function TumbleweedIcon({ className = "w-6 h-6 mr-2" }) {
    return (
        <svg className={`${className} text-orange-500`} viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="8" strokeDasharray="15 8" strokeLinecap="round" />
        </svg>
    );
}
