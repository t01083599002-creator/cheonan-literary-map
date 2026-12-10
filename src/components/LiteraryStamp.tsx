import React from 'react';

export const LiteraryStamp: React.FC = () => {
  // Generate perforated stamp tooth mask points cleanly via SVG path
  return (
    <div
      className="relative inline-flex items-center justify-end select-none"
      aria-label="천안 문학 우표 및 우편 소인"
    >
      {/* Circular Postmark Cancellation overlapping left edge of the stamp */}
      <svg
        viewBox="0 0 132 76"
        className="w-[88px] h-[50px] sm:w-[116px] sm:h-[66px] -mr-7 sm:-mr-9 mt-2 sm:mt-3 z-10 pointer-events-none text-[#242825]/70"
        fill="none"
        aria-hidden="true"
      >
        {/* Wavy postal cancellation lines */}
        <path
          d="M2 24 Q 14 19, 26 24 T 50 24"
          stroke="currentColor"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M2 33 Q 14 28, 26 33 T 50 33"
          stroke="currentColor"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M2 42 Q 14 37, 26 42 T 50 42"
          stroke="currentColor"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M2 51 Q 14 46, 26 51 T 50 51"
          stroke="currentColor"
          strokeWidth="1.05"
          strokeLinecap="round"
        />

        {/* Concentric circular postmark seal */}
        <circle
          cx="90"
          cy="38"
          r="30"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <circle
          cx="90"
          cy="38"
          r="24.5"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray="2 1.5"
        />
        <line
          x1="62"
          y1="32.5"
          x2="118"
          y2="32.5"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <line
          x1="62"
          y1="43.5"
          x2="118"
          y2="43.5"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <text
          x="90"
          y="25.5"
          textAnchor="middle"
          fill="currentColor"
          fontSize="6.5"
          fontFamily="Noto Serif KR, serif"
          letterSpacing="1.6"
        >
          천안문학우편
        </text>
        <text
          x="90"
          y="40.5"
          textAnchor="middle"
          fill="currentColor"
          fontSize="6.2"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="0.9"
        >
          CHEONAN
        </text>
        <text
          x="90"
          y="55"
          textAnchor="middle"
          fill="currentColor"
          fontSize="5.8"
          fontFamily="Noto Serif KR, serif"
          letterSpacing="1.2"
        >
          문장동
        </text>
      </svg>

      {/* Perforated Postage Stamp */}
      <svg
        viewBox="0 0 92 108"
        className="w-[62px] h-[73px] sm:w-[78px] sm:h-[92px] shrink-0"
        fill="none"
        role="img"
        aria-label="천안의 문학 우표"
      >
        <defs>
          {/* Perforated stamp silhouette with semicircular notches */}
          <mask id="stamp-perforation">
            <rect x="0" y="0" width="92" height="108" fill="white" />
            {/* Top notches */}
            {Array.from({ length: 9 }).map((_, idx) => (
              <circle
                key={`t-${idx}`}
                cx={6 + idx * 10}
                cy="0"
                r="2.6"
                fill="black"
              />
            ))}
            {/* Bottom notches */}
            {Array.from({ length: 9 }).map((_, idx) => (
              <circle
                key={`b-${idx}`}
                cx={6 + idx * 10}
                cy="108"
                r="2.6"
                fill="black"
              />
            ))}
            {/* Left notches */}
            {Array.from({ length: 10 }).map((_, idx) => (
              <circle
                key={`l-${idx}`}
                cx="0"
                cy={9 + idx * 10}
                r="2.6"
                fill="black"
              />
            ))}
            {/* Right notches */}
            {Array.from({ length: 10 }).map((_, idx) => (
              <circle
                key={`r-${idx}`}
                cx="92"
                cy={9 + idx * 10}
                r="2.6"
                fill="black"
              />
            ))}
          </mask>
        </defs>

        <g mask="url(#stamp-perforation)">
          {/* Crisp archival stamp paper */}
          <rect x="0" y="0" width="92" height="108" fill="#FAF8F3" />
          {/* Thin hairline outer ink border inside teeth */}
          <rect
            x="6.5"
            y="6.5"
            width="79"
            height="95"
            stroke="#3B5F99"
            strokeWidth="0.9"
            fill="#FFFFFF"
          />
          <rect
            x="9.5"
            y="9.5"
            width="73"
            height="89"
            stroke="#242825"
            strokeOpacity="0.22"
            strokeWidth="0.6"
          />

          {/* Top stamp header */}
          <text
            x="14"
            y="20"
            fill="#3B5F99"
            fontSize="6.5"
            fontFamily="Noto Serif KR, serif"
            letterSpacing="0.8"
          >
            문학우표
          </text>
          <text
            x="78"
            y="20"
            textAnchor="end"
            fill="#CA5C3E"
            fontSize="6.5"
            fontFamily="IBM Plex Mono, monospace"
          >
            NO.01
          </text>

          {/* Botanical + Open Book + Fountain Pen Nib Line Illustration */}
          {/* Gentle horizon / path */}
          <path
            d="M20 71 C 33 65, 58 65, 72 71"
            stroke="#559F4B"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          {/* Open book */}
          <path
            d="M24 58 C 32 54, 41 55, 46 59 C 51 55, 60 54, 68 58 L 68 70 C 60 66, 51 67, 46 71 C 41 67, 32 66, 24 70 Z"
            fill="#FAF8F3"
            stroke="#242825"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <line
            x1="46"
            y1="59"
            x2="46"
            y2="71"
            stroke="#242825"
            strokeWidth="0.9"
          />
          {/* Subtle text lines inside open book */}
          <line
            x1="28.5"
            y1="61.5"
            x2="41.5"
            y2="60.5"
            stroke="#242825"
            strokeOpacity="0.45"
            strokeWidth="0.7"
          />
          <line
            x1="28.5"
            y1="65"
            x2="41.5"
            y2="64"
            stroke="#242825"
            strokeOpacity="0.45"
            strokeWidth="0.7"
          />
          <line
            x1="50.5"
            y1="60.5"
            x2="63.5"
            y2="61.5"
            stroke="#242825"
            strokeOpacity="0.45"
            strokeWidth="0.7"
          />
          <line
            x1="50.5"
            y1="64"
            x2="63.5"
            y2="65"
            stroke="#242825"
            strokeOpacity="0.45"
            strokeWidth="0.7"
          />

          {/* Fountain pen nib rising above book */}
          <path
            d="M46 29 L 52.5 41 L 49.5 49 L 42.5 49 L 39.5 41 Z"
            stroke="#CA5C3E"
            strokeWidth="1.1"
            fill="#FFFFFF"
            strokeLinejoin="round"
          />
          <line
            x1="46"
            y1="29"
            x2="46"
            y2="41.5"
            stroke="#CA5C3E"
            strokeWidth="0.9"
          />
          <circle cx="46" cy="42.5" r="1.15" fill="#CA5C3E" />

          {/* Bottom stamp caption */}
          <line
            x1="14"
            y1="81"
            x2="78"
            y2="81"
            stroke="#242825"
            strokeOpacity="0.16"
            strokeWidth="0.6"
          />
          <text
            x="46"
            y="91.5"
            textAnchor="middle"
            fill="#242825"
            fontSize="6.8"
            fontFamily="Noto Serif KR, serif"
            letterSpacing="1.1"
          >
            천안의 문학
          </text>
        </g>

        {/* Crisp outer hairline outline matching tooth border */}
        <rect
          x="0.5"
          y="0.5"
          width="91"
          height="107"
          stroke="#242825"
          strokeOpacity="0.16"
          strokeWidth="0.8"
          mask="url(#stamp-perforation)"
        />
      </svg>
    </div>
  );
};
