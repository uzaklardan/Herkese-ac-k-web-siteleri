import React from 'react';

const iconProps = {
    className: "w-8 h-8",
    fill: "none",
    stroke: "currentColor",
    viewBox: "0 0 24 24",
    strokeWidth: "1.5",
};

const smallIconProps = {
    ...iconProps,
    className: "w-6 h-6",
}

export const LightbulbIcon: React.FC = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-2.286 0-4.286-1-6-3" />
        <path d="M15 19c2.286 0 4.286-1 6-3" />
        <path d="M12 21V12" />
        <path d="M12 12a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z" />
    </svg>
);

export const CheckCircleIcon: React.FC = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const XCircleIcon: React.FC = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const DollarSignIcon: React.FC = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
        <path d="M12 18a6 6 0 0 0 0-12" />
    </svg>
);

export const BarChartIcon: React.FC = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M3 8v-3a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3" />
        <path d="M12 3v18" />
    </svg>
);

export const TargetIcon: React.FC = () => (
    <svg {...iconProps} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
    </svg>
);

export const UsersIcon: React.FC = () => (
    <svg {...smallIconProps} strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="8.5" cy="7" r="4" />
        <path d="M20 8v6m3-3h-6" />
    </svg>
);

export const PlayCircleIcon: React.FC = () => (
     <svg {...smallIconProps} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="m10 8 6 4-6 4V8z" />
    </svg>
);

export const EyeIcon: React.FC = () => (
    <svg {...smallIconProps} strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

export const CalendarIcon: React.FC = () => (
    <svg {...smallIconProps} strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
        <line x1="16" x2="16" y1="2" y2="6" />
        <line x1="8" x2="8" y1="2" y2="6" />
        <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
);
