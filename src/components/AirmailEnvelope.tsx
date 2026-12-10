import React from 'react';
import { motion } from 'motion/react';
import { LiteraryStamp } from './LiteraryStamp';

export type EnvelopePhase = 'sealed' | 'flipping' | 'flap-open' | 'rising' | 'letter';

interface AirmailEnvelopeProps {
  phase: EnvelopePhase;
  reducedMotion: boolean;
  onOpenClick: () => void;
}

export const AirmailEnvelope: React.FC<AirmailEnvelopeProps> = ({
  phase,
  reducedMotion,
  onOpenClick,
}) => {
  const isFlipped = phase !== 'sealed';
  const isFlapOpen =
    phase === 'flap-open' || phase === 'rising' || phase === 'letter';
  const isLetterRising = phase === 'rising' || phase === 'letter';

  return (
    <div className="w-full max-w-[850px] mx-auto flex flex-col items-center">
      {/* 3D Perspective Stage */}
      <div className="envelope-scene w-full">
        <motion.div
          className="envelope-3d relative w-full min-h-[430px] sm:min-h-[460px] md:min-h-0 md:aspect-[1.65/1]"
          initial={false}
          animate={{
            rotateY: isFlipped ? 180 : 0,
            y: phase === 'rising' ? 36 : 0,
          }}
          transition={
            reducedMotion
              ? { duration: 0.01 }
              : {
                  rotateY: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
                  y: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                }
          }
        >
          {/* ================= FRONT OF ENVELOPE ================= */}
          <div
            className="envelope-face absolute inset-0 airmail-frame p-[8px] sm:p-[11px] shadow-[0_2px_10px_rgba(36,40,37,0.06)]"
            aria-hidden={isFlipped}
          >
            {/* Pure white inner envelope surface */}
            <div className="relative w-full h-full bg-white border border-[#242825]/12 flex flex-col justify-between p-5 sm:p-8 md:p-9 lg:p-11">
              {/* Top Row: Left metadata + Recipient | Right Stamp + Postmark */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col">
                  <p className="font-postal-mono text-[10px] sm:text-[11px] tracking-[0.2em] text-[#3B5F99] uppercase">
                    CHEONAN LITERARY MAIL
                  </p>

                  {/* Recipient Area (Top Left) */}
                  <div className="mt-5 sm:mt-6">
                    <p className="text-[11px] sm:text-xs text-[#242825]/80 font-medium tracking-[0.06em]">
                      받는 사람
                    </p>
                    <p className="mt-1 text-base sm:text-lg text-[#242825] font-medium tracking-[0.04em]">
                      그 사람
                    </p>
                  </div>
                </div>

                {/* Literary Postage Stamp & Postmark (Top Right) */}
                <div className="shrink-0">
                  <LiteraryStamp />
                </div>
              </div>

              {/* Generous editorial middle whitespace */}
              <div className="flex-1 min-h-[20px] sm:min-h-[32px]" />

              {/* Bottom-Right Area: Sender + Main Address Title + Dotted line & Postal boxes */}
              <div className="flex flex-col items-end text-right">
                <div className="mb-3 sm:mb-3.5">
                  <p className="text-[11px] sm:text-xs text-[#242825]/80 font-medium tracking-[0.06em]">
                    보내는 사람
                  </p>
                  <p className="mt-0.5 text-sm sm:text-[15px] text-[#242825] font-medium tracking-[0.04em]">
                    천안의 문학
                  </p>
                </div>

                {/* Main Title (Fictional Postal Address, largest element, no label) */}
                <h1 className="font-brush-title text-[clamp(2.05rem,8vw,2.55rem)] sm:text-[3rem] md:text-[3.2rem] lg:text-[3.65rem] leading-[1.18] tracking-[-0.01em] select-none">
                  <span className="block">
                    <span className="text-[#242825]">천안시</span>{' '}
                    <span className="text-[#559F4B]">문학구</span>
                  </span>
                  <span className="block mt-0.5">
                    <span className="text-[#3B5F99]">문장동</span>{' '}
                    <span className="text-[#CA5C3E]">지도로</span>
                  </span>
                </h1>

                {/* Thin dotted underline */}
                <div
                  className="w-full max-w-[290px] sm:max-w-[400px] border-b border-dotted border-[#242825]/35 mt-3 sm:mt-4"
                  aria-hidden="true"
                />

                {/* Empty Postal Code Boxes */}
                <div
                  className="mt-3 sm:mt-3.5 flex items-center gap-1.5 sm:gap-2"
                  aria-label="빈 우편번호 칸"
                >
                  {[0, 1, 2, 3, 4].map((box) => (
                    <span
                      key={box}
                      className="w-6 h-7 sm:w-7 sm:h-8 border border-[#CA5C3E]/60 bg-white inline-block"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ================= BACK OF ENVELOPE ================= */}
          <div
            className="envelope-face envelope-back absolute inset-0 airmail-frame p-[8px] sm:p-[11px] shadow-[0_2px_10px_rgba(36,40,37,0.06)]"
            aria-hidden={!isFlipped}
          >
            <div className="relative w-full h-full bg-[#F5F3EE] border border-[#242825]/12 overflow-visible">
              {/* Inner envelope cavity background */}
              <div className="absolute inset-0 bg-[#EFECE5]" />

              {/* Rising tucked letter sheet inside envelope pocket */}
              <motion.div
                className="
                  absolute left-[6%] right-[6%] top-[8%] bottom-[12%]
                  bg-[#FDFCF9] border border-[#242825]/15
                  px-6 py-7 sm:px-10 sm:py-9
                  flex flex-col justify-between
                  pointer-events-none
                "
                style={{ zIndex: isFlapOpen ? 20 : 10 }}
                initial={false}
                animate={{
                  y: isLetterRising ? -115 : 10,
                  opacity: isLetterRising ? 1 : isFlapOpen ? 0.98 : 0.7,
                }}
                transition={
                  reducedMotion
                    ? { duration: 0.01 }
                    : { duration: 0.68, ease: [0.22, 1, 0.36, 1] }
                }
              >
                <div className="border-b border-[#242825]/10 pb-3 flex items-center justify-between">
                  <span className="font-postal-mono text-[10px] tracking-[0.18em] text-[#3B5F99]">
                    CHEONAN LITERARY MAIL
                  </span>
                  <span className="text-[11px] text-[#242825]/45">천안의 문학</span>
                </div>
                <div className="space-y-2.5 text-[#242825]/75 text-sm sm:text-base font-editorial-serif leading-relaxed pt-3">
                  <p className="font-medium text-[#242825]">그 사람에게.</p>
                  <p>당신이 지나온 길 어딘가에</p>
                  <p>누군가의 문장이 머물러 있습니다.</p>
                </div>
                <div className="h-4" />
              </motion.div>

              {/* Lower & side pocket flaps (overlaying the bottom half of the tucked letter) */}
              <svg
                viewBox="0 0 740 468"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{ zIndex: 25 }}
                aria-hidden="true"
              >
                {/* Left side fold */}
                <polygon
                  points="0,0 370,252 0,468"
                  fill="#FAF9F6"
                  stroke="#242825"
                  strokeOpacity="0.1"
                  strokeWidth="1"
                />
                {/* Right side fold */}
                <polygon
                  points="740,0 370,252 740,468"
                  fill="#FAF9F6"
                  stroke="#242825"
                  strokeOpacity="0.1"
                  strokeWidth="1"
                />
                {/* Bottom pocket triangle */}
                <polygon
                  points="0,468 370,214 740,468"
                  fill="#FFFFFF"
                  stroke="#242825"
                  strokeOpacity="0.12"
                  strokeWidth="1.1"
                />
              </svg>

              {/* Top Triangular Envelope Flap (hinges open around top edge) */}
              <motion.div
                className="absolute top-0 left-0 right-0 h-[58%] pointer-events-none"
                style={{
                  transformOrigin: 'top center',
                  transformStyle: 'preserve-3d',
                  zIndex: isFlapOpen ? 5 : 30,
                }}
                initial={false}
                animate={{
                  rotateX: isFlapOpen ? 180 : 0,
                }}
                transition={
                  reducedMotion
                    ? { duration: 0.01 }
                    : { duration: 0.58, ease: [0.22, 1, 0.36, 1] }
                }
              >
                <svg
                  viewBox="0 0 740 272"
                  preserveAspectRatio="none"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <polygon
                    points="0,0 740,0 370,262"
                    fill="#FFFFFF"
                    stroke="#242825"
                    strokeOpacity="0.14"
                    strokeWidth="1.2"
                  />
                  {/* Minimal paper seal accent at flap tip */}
                  <circle
                    cx="370"
                    cy="238"
                    r="11"
                    fill="#FFFFFF"
                    stroke="#CA5C3E"
                    strokeWidth="1"
                  />
                  <circle cx="370" cy="238" r="4" fill="#CA5C3E" fillOpacity="0.8" />
                </svg>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Primary CTA Button directly below the envelope */}
      <div
        className={`mt-8 sm:mt-10 transition-opacity duration-200 ${
          phase === 'sealed' ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={onOpenClick}
          disabled={phase !== 'sealed'}
          className="
            min-h-[44px] px-8 py-3
            bg-[#1f3968] text-[#FFFFFF]
            border border-[#1f3968]
            text-sm sm:text-[15px] font-medium tracking-[0.06em]
            hover:bg-[#172b50] hover:border-[#172b50]
            focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f3968]
            transition-colors duration-150 cursor-pointer whitespace-nowrap
          "
        >
          편지 열어보기
        </button>
      </div>
    </div>
  );
};
