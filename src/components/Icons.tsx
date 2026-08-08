type IconProps = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  "aria-hidden": true as const,
};

export const ArrowRight = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M5 12h13M13 6l6 6-6 6" />
  </svg>
);

export const Plus = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Download = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" />
  </svg>
);

export const Check = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="m5 12 4 4L19 6" />
  </svg>
);

export const ChevronUp = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="m18 15-6-6-6 6" />
  </svg>
);

export const Close = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

/* Service icons */
export const IconSupport = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.7} className={className}>
    <path d="M5 17.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-1.5M8 10l4 4 4-4M12 14V3" />
  </svg>
);

export const IconApi = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.7} className={className}>
    <path d="M8 8h8M8 16h8M4 12h16M6 4v16M18 4v16" />
  </svg>
);

export const IconAi = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.7} className={className}>
    <path d="M12 3a9 9 0 1 0 9 9M12 7v5l3 2M16 4h4v4" />
  </svg>
);

export const IconRecords = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.7} className={className}>
    <path d="M4 4h16v16H4zM8 8h8M8 12h5M8 16h6" />
  </svg>
);

export const IconTally = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.7} className={className}>
    <path d="M8 12h8M12 8v8M5 20V4m14 16V4" />
  </svg>
);

export const IconTeam = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.7} className={className}>
    <path d="M5 18a7 7 0 0 1 14 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
  </svg>
);

/* Approach icons */
export const IconCollab = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.7} className={className}>
    <path d="M4 12h16M12 4v16" />
    <circle cx="12" cy="12" r="8" />
  </svg>
);

export const IconMethod = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.7} className={className}>
    <path d="M7 12.5 10 16l7-8" />
    <path d="M21 12a9 9 0 1 1-4.9-8" />
  </svg>
);

export const IconAdapt = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.7} className={className}>
    <path d="M12 3v18M3 12h18" />
    <circle cx="12" cy="12" r="7" />
  </svg>
);
