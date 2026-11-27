import React from 'react';

interface TaskinLogoProps {
  name: string;
  subtitle: string;
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const TaskinLogo: React.FC<TaskinLogoProps> = ({
  name,
  subtitle,
  variant = 'light',
  compact = false,
}) => {
  const isDark = variant === 'dark';
  const primaryStroke = isDark ? '#FFFFFF' : '#0D2461';
  const secondaryFill = isDark ? '#132E7A' : '#F4F7FC';
  const textPrimary = isDark ? 'text-white' : 'text-[#0D2461]';
  const textSub = isDark ? 'text-[#E5B94C]' : 'text-[#4A5568]';

  return (
    <div className="inline-flex items-center gap-3 shrink-0">
      {/* Geometric 8-petal Uzbek rosette emblem */}
      <svg
        width={compact ? 36 : 42}
        height={compact ? 36 : 42}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer 8-petal geometric rosette formed by rotated precision frames */}
        <g stroke={primaryStroke} strokeWidth="2.1" strokeLinejoin="round">
          <rect
            x="11"
            y="11"
            width="26"
            height="26"
            rx="4.5"
            fill={secondaryFill}
          />
          <rect
            x="11"
            y="11"
            width="26"
            height="26"
            rx="4.5"
            transform="rotate(45 24 24)"
            fill={secondaryFill}
          />
        </g>

        {/* Inner interlocking 8-point geometric petals */}
        <path
          d="M24 9.5L27.4 17.6L35.5 14.5L32.4 22.6L40.5 24L32.4 25.4L35.5 33.5L27.4 30.4L24 38.5L20.6 30.4L12.5 33.5L15.6 25.4L7.5 24L15.6 22.6L12.5 14.5L20.6 17.6L24 9.5Z"
          fill={isDark ? '#0D2461' : '#0D2461'}
          stroke={primaryStroke}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Warm Gold / Champagne rosette center */}
        <circle cx="24" cy="24" r="5.5" fill="#E5B94C" />
        <path
          d="M24 19.6L25.4 22.6L28.4 24L25.4 25.4L24 28.4L22.6 25.4L19.6 24L22.6 22.6L24 19.6Z"
          fill="#FFFFFF"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-bold tracking-[0.06em] whitespace-nowrap ${
            compact ? 'text-base' : 'text-lg'
          } ${textPrimary}`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {name}
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold tracking-[0.16em] whitespace-nowrap ${textSub}`}
        >
          {subtitle}
        </span>
      </div>
    </div>
  );
};
