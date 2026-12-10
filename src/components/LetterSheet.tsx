import React from 'react';
import { motion } from 'motion/react';

interface LetterSheetProps {
  reducedMotion: boolean;
  onOpenMap: () => void;
  onReturnToEnvelope: () => void;
}

export const LetterSheet: React.FC<LetterSheetProps> = ({
  reducedMotion,
  onOpenMap,
  onReturnToEnvelope,
}) => {
  return (
    <motion.article
      aria-label="천안의 문학으로부터 도착한 편지"
      className="w-full max-w-[620px] mx-auto bg-[#FDFCF9] border border-[#242825]/14 shadow-[0_2px_12px_rgba(36,40,37,0.05)]"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reducedMotion
          ? { duration: 0.01 }
          : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {/* Subtle top airmail accent line */}
      <div className="h-[3px] w-full airmail-frame" aria-hidden="true" />

      <div className="px-7 py-10 sm:px-14 sm:py-14">
        {/* Editorial letterheader */}
        <header className="flex items-center justify-between pb-6 mb-9 border-b border-[#242825]/10">
          <span className="font-postal-mono text-[10px] sm:text-[11px] tracking-[0.2em] text-[#3B5F99] uppercase">
            CHEONAN LITERARY MAIL
          </span>
          <span className="text-xs text-[#242825]/50 tracking-[0.06em]">
            천안시 문학구 문장동 지도로
          </span>
        </header>

        {/* Letter Body */}
        <div className="font-editorial-serif text-[#242825] text-[15.5px] sm:text-[17px] leading-[1.95] tracking-[0.01em] space-y-7">
          <p className="font-medium text-[17px] sm:text-[19px]">
            그 사람에게.
          </p>

          <p>
            당신이 지나온 길 어딘가에
            <br />
            누군가의 문장이 머물러 있습니다.
          </p>

          <p>
            작가가 걸었던 길과
            <br />
            작품에 담긴 풍경,
            <br />
            오늘도 문학이 이어지는 공간.
          </p>

          <p>
            익숙했던 천안을
            <br />
            조금은 낯선 방법으로 만나보려 합니다.
          </p>

          <p>천안에서 당신에게, 문학 한 통.</p>

          <p className="pt-2 text-right font-medium text-[#242825]">
            천안의 문학으로부터.
          </p>
        </div>

        {/* Bottom Actions */}
        <footer className="mt-12 pt-8 border-t border-[#242825]/10 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={onOpenMap}
            className="
              min-h-[44px] px-8 py-3
              bg-[#242825] text-[#FFFFFF]
              border border-[#242825]
              text-sm sm:text-[15px] font-medium tracking-[0.06em]
              hover:bg-[#CA5C3E] hover:border-[#CA5C3E]
              focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CA5C3E]
              transition-colors duration-150 cursor-pointer whitespace-nowrap
            "
          >
            동봉된 지도 펼치기
          </button>

          <button
            type="button"
            onClick={onReturnToEnvelope}
            className="
              mt-2 min-h-[40px] px-4 py-1.5
              text-xs sm:text-[13px] text-[#242825]/55
              hover:text-[#242825] underline underline-offset-4 decoration-[#242825]/25
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242825]
              transition-colors duration-150 cursor-pointer whitespace-nowrap
            "
          >
            봉투 다시 보기
          </button>
        </footer>
      </div>
    </motion.article>
  );
};
