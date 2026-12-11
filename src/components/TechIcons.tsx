"use client";

export type TechIconKey =
  | "laravel"
  | "php"
  | "mysql"
  | "oracle"
  | "react"
  | "nextjs"
  | "typescript"
  | "tailwind"
  | "excel"
  | "google"
  | "firebase"
  | "git";

export function TechBrandIcon({
  id,
  className = "h-7 w-7",
}: {
  id: TechIconKey;
  className?: string;
}) {
  switch (id) {
    case "laravel":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M21.2 7.2L17.4 5l-3.8 2.2v4.3l-3.8 2.2V5L6 2.8 2.2 5v11.6L6 18.8l3.8-2.2 3.8 2.2 7.6-4.4V7.2Z"
            stroke="#FF2D20"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M6 7.2L9.8 5M6 7.2L2.2 5M6 7.2v11.6M13.6 11.5l3.8 2.2 3.8-2.2M17.4 9.3v4.4M13.6 15.9v2.9"
            stroke="#FF2D20"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "php":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10.5" ry="6.2" fill="#777BB4" fillOpacity="0.18" stroke="#777BB4" strokeWidth="1.6" />
          <text
            x="12"
            y="14.2"
            textAnchor="middle"
            fill="#8F94D4"
            fontSize="6.6"
            fontWeight="800"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            php
          </text>
        </svg>
      );

    case "mysql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="3" stroke="#00758F" strokeWidth="1.7" />
          <path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" stroke="#00758F" strokeWidth="1.7" />
          <path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" stroke="#F29111" strokeWidth="1.7" />
        </svg>
      );

    case "oracle":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="2.2"
            y="7.2"
            width="19.6"
            height="9.6"
            rx="4.8"
            stroke="#F80000"
            strokeWidth="2.3"
          />
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#38BDF8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#38BDF8" strokeWidth="1.45" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.45"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.45"
          />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r="9.5"
            stroke="currentColor"
            strokeWidth="1.6"
            className="text-[#111318] dark:text-white"
          />
          <path
            d="M8.5 16V8.5l8.8 10.5M15.5 8.5v5.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[#111318] dark:text-white"
          />
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
          <path
            d="M6.5 11.2h5m-2.5 0v6.3m4.5-.8c.6.6 1.5 1 2.5 1 1.4 0 2.3-.7 2.3-1.8 0-1-.6-1.5-1.9-1.9l-.9-.3c-.9-.3-1.4-.6-1.4-1.3 0-.8.7-1.4 1.8-1.4.8 0 1.5.3 2 .8"
            stroke="#FFFFFF"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12Z"
            fill="#06B6D4"
          />
        </svg>
      );

    case "excel":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="2.5" fill="#217346" fillOpacity="0.16" stroke="#217346" strokeWidth="1.6" />
          <path d="M12 3v18M4 9h16M4 15h16" stroke="#217346" strokeWidth="1.2" strokeOpacity="0.55" />
          <rect x="2.5" y="7" width="10" height="10" rx="2" fill="#217346" />
          <path d="M5.5 9.8l4 4.4m0-4.4l-4 4.4" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case "google":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M21.35 11.1H12v3.2h5.35c-.45 2.3-2.45 3.85-5.35 3.85a6.15 6.15 0 1 1 0-12.3c1.55 0 2.95.55 4.05 1.55l2.4-2.4A9.55 9.55 0 1 0 12 21.55c5.5 0 9.45-3.85 9.45-9.25 0-.4-.03-.8-.1-1.2Z"
            fill="#4285F4"
          />
          <path
            d="M3.65 7.45l2.8 2.05A6.15 6.15 0 0 1 12 5.85c1.55 0 2.95.55 4.05 1.55l2.4-2.4A9.5 9.5 0 0 0 3.65 7.45Z"
            fill="#EA4335"
          />
          <path
            d="M12 21.55c2.65 0 4.95-.9 6.65-2.45l-2.95-2.3c-.95.65-2.2 1.05-3.7 1.05-2.85 0-5.25-1.9-6.1-4.5l-2.85 2.2A9.55 9.55 0 0 0 12 21.55Z"
            fill="#34A853"
          />
          <path
            d="M5.9 13.35a6.1 6.1 0 0 1 0-2.7L3.05 8.45a9.55 9.55 0 0 0 0 7.1l2.85-2.2Z"
            fill="#FBBC05"
          />
        </svg>
      );

    case "firebase":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M5 17.5L7.6 4.2c.12-.62.94-.78 1.28-.24L11.6 8.6 14.3 5.7c.4-.43 1.12-.22 1.22.36L19 17.5 12 21.5 5 17.5Z"
            fill="#FFA000"
            fillOpacity="0.22"
            stroke="#FFA000"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path d="M5 17.5L15.5 6.2" stroke="#F57C00" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="12"
            y="2.5"
            width="13.4"
            height="13.4"
            rx="2.2"
            transform="rotate(45 12 2.5)"
            fill="#F05032"
            fillOpacity="0.16"
            stroke="#F05032"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="8.2" r="1.4" fill="#F05032" />
          <circle cx="12" cy="15.8" r="1.4" fill="#F05032" />
          <circle cx="15.8" cy="12" r="1.4" fill="#F05032" />
          <path d="M12 9.6v4.8M12 9.6l2.8 2.4" stroke="#F05032" strokeWidth="1.5" />
        </svg>
      );
  }
}
