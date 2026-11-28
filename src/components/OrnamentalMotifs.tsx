import React from "react";

export const HeartWedsMotif: React.FC<{ className?: string }> = ({
  className = "w-32 h-14",
}) => (
  <svg
    viewBox="0 0 180 76"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Weds"
  >
    {/* Left & right ornamental scrolls echoing Page 1 */}
    <path
      d="M54 38C42 26 24 28 20 40C16 50 28 58 38 52C44 48 44 40 36 39"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M126 38C138 26 156 28 160 40C164 50 152 58 142 52C136 48 136 40 144 39"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    {/* Central heart */}
    <path
      d="M90 64C90 64 58 46 58 26C58 16 66 10 75 10C82 10 87 14 90 19C93 14 98 10 105 10C114 10 122 16 122 26C122 46 90 64 90 64Z"
      stroke="currentColor"
      strokeWidth="1.4"
      fill="currentColor"
      fillOpacity="0.06"
    />
    <text
      x="90"
      y="37"
      textAnchor="middle"
      fill="currentColor"
      style={{
        fontFamily: "'Great Vibes', cursive",
        fontSize: "20px",
      }}
    >
      Weds
    </text>
  </svg>
);

export const MughalDivider: React.FC<{ className?: string }> = ({
  className = "w-48 h-6",
}) => (
  <svg
    viewBox="0 0 240 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <line
      x1="8"
      y1="14"
      x2="94"
      y2="14"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.45"
    />
    <line
      x1="146"
      y1="14"
      x2="232"
      y2="14"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.45"
    />
    <path
      d="M120 4L126 14L120 24L114 14L120 4Z"
      stroke="currentColor"
      strokeWidth="1.1"
      fill="currentColor"
      fillOpacity="0.14"
    />
    <circle cx="104" cy="14" r="2.2" fill="currentColor" fillOpacity="0.6" />
    <circle cx="136" cy="14" r="2.2" fill="currentColor" fillOpacity="0.6" />
  </svg>
);

export const HaldiGarlandMotif: React.FC<{ className?: string }> = ({
  className = "w-56 h-12",
}) => (
  <svg
    viewBox="0 0 240 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M10 8C48 34 86 34 120 14C154 34 192 34 230 8"
      stroke="#D97706"
      strokeWidth="2.2"
      strokeDasharray="3 4"
      strokeLinecap="round"
    />
    {[35, 65, 120, 175, 205].map((cx, i) => (
      <g key={cx} transform={`translate(${cx}, ${i === 2 ? 22 : 28})`}>
        <path d="M-5 8L5 8L3 0L-3 0Z" fill="#B68D40" />
        <circle cx="0" cy="10" r="1.6" fill="#D97706" />
      </g>
    ))}
    <circle cx="120" cy="14" r="6" fill="#F59E0B" />
    <circle cx="120" cy="14" r="2.5" fill="#B45309" />
  </svg>
);
