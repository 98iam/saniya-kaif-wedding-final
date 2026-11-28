import React from "react";

interface SkCrestProps {
  className?: string;
}

export const SkCrest: React.FC<SkCrestProps> = ({ className = "w-14 h-14" }) => {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Saniya & Kaif Monogram"
    >
      <circle
        cx="60"
        cy="60"
        r="52"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeOpacity="0.65"
      />
      <circle
        cx="60"
        cy="60"
        r="46"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeOpacity="0.35"
        strokeDasharray="2 3"
      />
      {/* Subtle floral corner motif echoing the printed card */}
      <path
        d="M24 88C28 80 35 76 42 78C39 85 32 90 24 88Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <path
        d="M96 88C92 80 85 76 78 78C81 85 88 90 96 88Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <text
        x="60"
        y="70"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: "'Cinzel', Georgia, serif",
          fontSize: "34px",
          fontWeight: 500,
          letterSpacing: "0.04em",
        }}
      >
        SK
      </text>
    </svg>
  );
};
