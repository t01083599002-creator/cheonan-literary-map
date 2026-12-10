import React from 'react';
import { CATEGORY_LIST, LiteraryCategory } from '../types/literary';

interface CategoryStampsProps {
  activeCategory: LiteraryCategory | 'all';
  onSelectCategory: (category: LiteraryCategory | 'all') => void;
  countsByCategory: Record<LiteraryCategory, number>;
  totalCount: number;
}

const CategoryLineIllustration: React.FC<{
  category: LiteraryCategory;
  color: string;
}> = ({ category, color }) => {
  if (category === 'space') {
    // Bookstore / Literary Hall architectural line-art
    return (
      <svg
        viewBox="0 0 48 40"
        className="w-9 h-8 sm:w-10 sm:h-8"
        fill="none"
        aria-hidden="true"
      >
        {/* Gabled roof */}
        <path
          d="M6 17 L24 6 L42 17"
          stroke={color}
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Building body */}
        <rect
          x="10"
          y="17"
          width="28"
          height="17"
          stroke="#242825"
          strokeWidth="1.2"
        />
        {/* Arched doorway */}
        <path
          d="M20 34 V25 C20 22.8, 28 22.8, 28 25 V34"
          stroke={color}
          strokeWidth="1.25"
        />
        {/* Book display windows */}
        <rect
          x="13.5"
          y="21"
          width="4"
          height="5.5"
          stroke="#242825"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <rect
          x="30.5"
          y="21"
          width="4"
          height="5.5"
          stroke="#242825"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        {/* Ground line */}
        <line
          x1="5"
          y1="34"
          x2="43"
          y2="34"
          stroke="#242825"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (category === 'work') {
    // Open book line-art
    return (
      <svg
        viewBox="0 0 48 40"
        className="w-9 h-8 sm:w-10 sm:h-8"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M7 13 C14 10, 21 11.5, 24 15 C27 11.5, 34 10, 41 13 V31 C34 28, 27 29.5, 24 33 C21 29.5, 14 28, 7 31 Z"
          stroke="#242825"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <line
          x1="24"
          y1="15"
          x2="24"
          y2="33"
          stroke={color}
          strokeWidth="1.3"
        />
        {/* Text lines */}
        <path
          d="M11 17.5 C15 16.5, 19 17, 21 18.5"
          stroke={color}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M11 22 C15 21, 19 21.5, 21 23"
          stroke="#242825"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M11 26.5 C15 25.5, 19 26, 21 27.5"
          stroke="#242825"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M27 18.5 C29 17, 33 16.5, 37 17.5"
          stroke={color}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M27 23 C29 21.5, 33 21, 37 22"
          stroke="#242825"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M27 27.5 C29 26, 33 25.5, 37 26.5"
          stroke="#242825"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Author's footprints: Fountain pen nib + ink path line-art
  return (
    <svg
      viewBox="0 0 48 40"
      className="w-9 h-8 sm:w-10 sm:h-8"
      fill="none"
      aria-hidden="true"
    >
      {/* Nib silhouette */}
      <path
        d="M31 7 L35 11 L24 27 L17 29 L19 22 Z"
        stroke="#242825"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Nib slit & breather hole */}
      <line
        x1="17"
        y1="29"
        x2="24.5"
        y2="20"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="25.5" cy="19" r="1.4" fill={color} />
      {/* Winding ink trail */}
      <path
        d="M8 33 C12 31.5, 14 33.5, 18 32 C22 30.5, 25 34, 31 33 C35 32.2, 38 33, 41 32.5"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const CategoryStamps: React.FC<CategoryStampsProps> = ({
  activeCategory,
  onSelectCategory,
  countsByCategory,
  totalCount,
}) => {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium tracking-[0.06em] text-[#242825]/70">
          문학 우표 분류
        </span>
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          aria-pressed={activeCategory === 'all'}
          className={`
            min-h-[32px] px-2.5 py-1 text-xs font-medium tracking-[0.04em]
            border transition-colors duration-150 cursor-pointer whitespace-nowrap
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3968]
            ${
              activeCategory === 'all'
                ? 'bg-[#1f3968] text-white border-[#1f3968]'
                : 'bg-white text-[#242825]/80 border-[#242825]/20 hover:border-[#242825]/50 hover:text-[#242825]'
            }
          `}
        >
          전체 보기 ({totalCount})
        </button>
      </div>

      {/* Three commemorative postage stamp filter buttons */}
      <div className="grid grid-cols-3 gap-2">
        {CATEGORY_LIST.map((cat) => {
          const isActive = activeCategory === cat.id;
          const loadedCount = countsByCategory[cat.id] ?? 0;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() =>
                onSelectCategory(isActive ? 'all' : cat.id)
              }
              aria-pressed={isActive}
              className="group relative text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3968]"
            >
              {/* Perforated stamp outer wrapper */}
              <div
                className="stamp-perforated p-[3px] transition-transform duration-150 group-hover:-translate-y-0.5"
                style={{
                  backgroundColor: isActive ? cat.color : '#DDD7CA',
                }}
              >
                {/* Inner stamp card */}
                <div
                  className="bg-[#FDFCF9] border border-dashed px-2 py-2.5 flex flex-col items-center justify-between min-h-[104px] sm:min-h-[112px] transition-colors duration-150"
                  style={{
                    borderColor: isActive ? cat.color : 'rgba(36, 40, 37, 0.3)',
                    backgroundColor: isActive ? '#FFFFFF' : '#FDFCF9',
                  }}
                >
                  {/* Top stamp micro-code */}
                  <div className="w-full flex items-center justify-between text-[9px] font-postal-mono tracking-[0.08em]">
                    <span style={{ color: cat.color }}>{cat.stampCode}</span>
                    <span className="text-[#242825]/55 tabular-nums">
                      {loadedCount}
                    </span>
                  </div>

                  {/* Line-art illustration */}
                  <div className="my-1.5 flex items-center justify-center">
                    <CategoryLineIllustration
                      category={cat.id}
                      color={cat.color}
                    />
                  </div>

                  {/* Category label */}
                  <span
                    className="text-[11px] sm:text-[11.5px] font-medium text-center leading-tight whitespace-nowrap"
                    style={{
                      color: isActive ? cat.color : '#242825',
                    }}
                  >
                    {cat.label}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
