import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, RotateCw, X } from 'lucide-react';
import {
  cleanDisplayText,
  formatDisplayAddress,
  isUnverifiedSchedule,
  resolvePlaceImageUrl,
} from '../data/literaryData';
import { CATEGORY_MAP, LiteraryPlace } from '../types/literary';

interface PostcardDetailProps {
  place: LiteraryPlace;
  coLocatedPlaces?: LiteraryPlace[];
  reducedMotion: boolean;
  onSelectPlace?: (place: LiteraryPlace) => void;
  onClose: () => void;
}

function nonEmpty(value?: string | null): string | null {
  return cleanDisplayText(value);
}

const OptionalThumbnail: React.FC<{
  rawPath: string;
  alt: string;
  label: string;
}> = ({ rawPath, alt, label }) => {
  const [failed, setFailed] = useState(false);
  const url = resolvePlaceImageUrl(rawPath);

  useEffect(() => {
    setFailed(false);
  }, [rawPath]);

  if (!url || failed) return null;

  return (
    <div className="flex items-start gap-3.5 pb-3 border-b border-[#242825]/10">
      <div className="w-20 h-28 shrink-0 bg-[#F5F3EE] border border-[#242825]/15 p-1 overflow-hidden flex items-center justify-center">
        <img
          src={url}
          alt={alt}
          onError={() => setFailed(true)}
          className="max-w-full max-h-full w-auto h-auto object-contain"
        />
      </div>
      <div className="min-w-0 pt-1">
        <p className="text-[11px] font-medium text-[#242825]/60">{label}</p>
        <p className="mt-0.5 text-xs sm:text-[13px] text-[#242825] font-medium leading-snug">
          {alt}
        </p>
      </div>
    </div>
  );
};

export const PostcardDetail: React.FC<PostcardDetailProps> = ({
  place,
  coLocatedPlaces,
  reducedMotion,
  onSelectPlace,
  onClose,
}) => {
  const [side, setSide] = useState<'front' | 'back'>('front');
  const [imgFailed, setImgFailed] = useState(false);
  const [isPortraitMain, setIsPortraitMain] = useState(false);

  const meta = CATEGORY_MAP[place.category];
  const fields = place.fields ?? {};
  const mainImageUrl = resolvePlaceImageUrl(place.image);

  useEffect(() => {
    setSide('front');
    setImgFailed(false);
    setIsPortraitMain(false);
  }, [place.id]);

  const frontSubline = (() => {
    if (place.category === 'work') {
      return [nonEmpty(place.placeName), nonEmpty(place.author)]
        .filter(Boolean)
        .join(' · ');
    }
    if (place.category === 'author') {
      return [nonEmpty(place.author), nonEmpty(fields.세부분류)]
        .filter(Boolean)
        .join(' · ');
    }
    return nonEmpty(fields.세부분류) ?? '';
  })();

  const placeDisplayName =
    nonEmpty(place.placeName) ??
    nonEmpty(fields.공간명) ??
    nonEmpty(fields.장소명) ??
    place.title;

  const addressDisplay = formatDisplayAddress(place);
  const spaceHoursUnverified = isUnverifiedSchedule(fields.운영시간);
  const spaceClosedUnverified = isUnverifiedSchedule(fields.휴무일);

  return (
    <motion.section
      aria-label={`${place.title} 우편 엽서 상세 정보`}
      className="
        fixed inset-x-0 bottom-0 z-[1000] max-h-[82vh] overflow-y-auto
        lg:absolute lg:inset-auto lg:bottom-6 lg:right-6 lg:w-[560px] lg:max-h-[calc(100%-3rem)]
        bg-[#FDFCF9] border-t lg:border border-[#242825]/20
        shadow-[0_-4px_20px_rgba(36,40,37,0.12)] lg:shadow-[0_4px_20px_rgba(36,40,37,0.12)]
      "
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      transition={
        reducedMotion
          ? { duration: 0.01 }
          : { duration: 0.25, ease: [0.16, 1, 0.3, 1] }
      }
    >
      {/* Subtle top airmail accent strip */}
      <div className="h-[4px] w-full airmail-frame" aria-hidden="true" />

      {/* Postcard Action Header */}
      <div className="px-5 py-3 border-b border-[#242825]/10 flex items-center justify-between gap-3 bg-[#FAF8F3] sticky top-0 z-10">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="text-xs font-medium tracking-[0.04em] whitespace-nowrap"
            style={{ color: meta.color }}
          >
            {meta.label}
          </span>
          <span className="text-[#242825]/30" aria-hidden="true">
            ·
          </span>
          <span className="text-xs text-[#242825]/60 font-postal-mono whitespace-nowrap">
            {side === 'front' ? 'FRONT' : 'BACK'}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSide((prev) => (prev === 'front' ? 'back' : 'front'))}
            className="
              min-h-[36px] px-3 py-1.5
              bg-white border border-[#242825]/20 text-[#242825]
              text-xs font-medium inline-flex items-center gap-1.5
              hover:border-[#1f3968] hover:text-[#1f3968]
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3968]
              transition-colors duration-150 cursor-pointer whitespace-nowrap
            "
          >
            <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{side === 'front' ? '엽서 뒷면 보기' : '엽서 앞면 보기'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="엽서 닫기"
            className="
              min-h-[36px] min-w-[36px] p-1.5
              bg-white border border-[#242825]/20 text-[#242825]/75
              hover:text-[#242825] hover:border-[#242825]/50
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242825]
              inline-flex items-center justify-center transition-colors duration-150 cursor-pointer
            "
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Same-coordinate multi-content switcher */}
      {coLocatedPlaces && coLocatedPlaces.length > 1 && onSelectPlace && (
        <div className="px-5 py-2.5 border-b border-[#242825]/10 bg-[#F5F3EE] flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-medium text-[#242825]/65 mr-1">
            같은 위치의 엽서 ({coLocatedPlaces.length})
          </span>
          {coLocatedPlaces.map((item) => {
            const itemMeta = CATEGORY_MAP[item.category];
            const isCurrent = item.id === place.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPlace(item)}
                className={`
                  px-2.5 py-1 text-xs border transition-colors duration-150 cursor-pointer whitespace-nowrap
                  ${
                    isCurrent
                      ? 'bg-[#1f3968] text-white border-[#1f3968]'
                      : 'bg-white text-[#242825] border-[#242825]/20 hover:border-[#1f3968]'
                  }
                `}
              >
                <span
                  className="mr-1.5 font-medium"
                  style={{ color: isCurrent ? '#FFFFFF' : itemMeta.color }}
                >
                  {itemMeta.label}
                </span>
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Postcard Body: Front vs Back */}
      {side === 'front' ? (
        <div className="p-5 sm:p-6">
          {mainImageUrl && !imgFailed && (
            <div className="w-full aspect-[16/10] bg-[#EFECE5] border border-[#242825]/12 overflow-hidden flex items-center justify-center mb-4">
              <img
                src={mainImageUrl}
                alt={place.title}
                onLoad={(e) => {
                  const { naturalWidth, naturalHeight } = e.currentTarget;
                  setIsPortraitMain(naturalHeight > naturalWidth);
                }}
                onError={() => setImgFailed(true)}
                className={
                  isPortraitMain
                    ? 'max-w-full max-h-full w-auto h-auto object-contain'
                    : 'w-full h-full object-cover'
                }
              />
            </div>
          )}

          <div>
            <h3 className="font-editorial-serif text-lg sm:text-xl font-semibold text-[#242825]">
              {place.title}
            </h3>
            {frontSubline && (
              <p className="mt-1 text-xs sm:text-sm text-[#242825]/70">
                {frontSubline}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-6">
          {/* Left Side of Postcard Back: Category-specific fields */}
          <div className="sm:col-span-7 space-y-4 sm:pr-4 sm:border-r sm:border-[#242825]/12">
            {place.category === 'space' && (
              <>
                {nonEmpty(fields.공간소개) && (
                  <div>
                    <h4 className="text-[11px] font-medium tracking-[0.06em] text-[#559F4B]">
                      공간 소개
                    </h4>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#242825]/85">
                      {nonEmpty(fields.공간소개)}
                    </p>
                  </div>
                )}

                {nonEmpty(fields.주요문학활동) && (
                  <div>
                    <h4 className="text-[11px] font-medium tracking-[0.06em] text-[#242825]/65">
                      주요 문학 활동
                    </h4>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#242825]/85">
                      {nonEmpty(fields.주요문학활동)}
                    </p>
                  </div>
                )}

                <div className="space-y-1.5 pt-1 border-t border-[#242825]/10">
                  {spaceHoursUnverified && spaceClosedUnverified ? (
                    <p className="text-xs text-[#242825]/80">
                      <span className="text-[#242825]/55 mr-2">운영시간</span>
                      방문 전 운영시간 확인 권장
                    </p>
                  ) : (
                    <>
                      <p className="text-xs text-[#242825]/80">
                        <span className="text-[#242825]/55 mr-2">운영시간</span>
                        {spaceHoursUnverified
                          ? '방문 전 운영시간 확인 권장'
                          : nonEmpty(fields.운영시간)}
                      </p>
                      <p className="text-xs text-[#242825]/80">
                        <span className="text-[#242825]/55 mr-2">휴무일</span>
                        {spaceClosedUnverified
                          ? '방문 전 운영시간 확인 권장'
                          : nonEmpty(fields.휴무일)}
                      </p>
                    </>
                  )}
                </div>

                {(nonEmpty(fields.홈페이지) || nonEmpty(fields.SNS)) && (
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {nonEmpty(fields.홈페이지)?.startsWith('http') && (
                      <a
                        href={fields.홈페이지!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#3B5F99] hover:underline"
                      >
                        <span>홈페이지</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                    {nonEmpty(fields.SNS)?.startsWith('http') && (
                      <a
                        href={fields.SNS!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#3B5F99] hover:underline"
                      >
                        <span>SNS</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </>
            )}

            {place.category === 'author' && (
              <>
                {/* Only render author portrait area when authorImage exists (omitted for 김부용) */}
                {nonEmpty(place.authorImage) && (
                  <OptionalThumbnail
                    rawPath={place.authorImage!}
                    alt={nonEmpty(fields.작가명) ?? nonEmpty(place.author) ?? place.title}
                    label="작가 인물 사진"
                  />
                )}

                {(nonEmpty(fields.작가명) ||
                  nonEmpty(fields.생몰연도) ||
                  nonEmpty(fields.주요장르)) && (
                  <div>
                    <h4 className="text-[11px] font-medium tracking-[0.06em] text-[#CA5C3E]">
                      작가 정보
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[#242825]">
                      {[
                        nonEmpty(fields.작가명) ?? nonEmpty(place.author),
                        nonEmpty(fields.생몰연도),
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                    {nonEmpty(fields.주요장르) && (
                      <p className="mt-0.5 text-xs text-[#242825]/65">
                        주요 장르: {fields.주요장르}
                      </p>
                    )}
                  </div>
                )}

                {nonEmpty(fields.작가소개) && (
                  <div>
                    <h4 className="text-[11px] font-medium tracking-[0.06em] text-[#242825]/65">
                      작가 소개
                    </h4>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#242825]/85">
                      {nonEmpty(fields.작가소개)}
                    </p>
                  </div>
                )}

                {nonEmpty(fields['천안과의 관계']) && (
                  <div>
                    <h4 className="text-[11px] font-medium tracking-[0.06em] text-[#242825]/65">
                      천안과의 관계
                    </h4>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#242825]/85">
                      {nonEmpty(fields['천안과의 관계'])}
                    </p>
                  </div>
                )}

                {nonEmpty(fields.대표작품) && (
                  <div>
                    <h4 className="text-[11px] font-medium tracking-[0.06em] text-[#242825]/65">
                      대표작품
                    </h4>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#242825]/85">
                      {nonEmpty(fields.대표작품)}
                    </p>
                  </div>
                )}

                {nonEmpty(fields.장소소개) && (
                  <div>
                    <h4 className="text-[11px] font-medium tracking-[0.06em] text-[#242825]/65">
                      장소 소개
                    </h4>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#242825]/85">
                      {nonEmpty(fields.장소소개)}
                    </p>
                  </div>
                )}
              </>
            )}

            {place.category === 'work' && (
              <>
                {nonEmpty(place.bookImage) && (
                  <OptionalThumbnail
                    rawPath={place.bookImage!}
                    alt={nonEmpty(fields.작품명) ?? place.title}
                    label="작품 도서 사진"
                  />
                )}

                {(nonEmpty(fields.작품명) ||
                  nonEmpty(fields.작가명) ||
                  nonEmpty(fields.발표연도) ||
                  nonEmpty(fields.장르)) && (
                  <div>
                    <h4 className="text-[11px] font-medium tracking-[0.06em] text-[#3B5F99]">
                      작품 정보
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[#242825]">
                      {[
                        nonEmpty(fields.작품명) ?? place.title,
                        nonEmpty(fields.작가명) ?? nonEmpty(place.author),
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                    {(nonEmpty(fields.장르) || nonEmpty(fields.발표연도)) && (
                      <p className="mt-0.5 text-xs text-[#242825]/65">
                        {[nonEmpty(fields.장르), nonEmpty(fields.발표연도)]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    )}
                  </div>
                )}

                {nonEmpty(fields.작품소개) && (
                  <div>
                    <h4 className="text-[11px] font-medium tracking-[0.06em] text-[#242825]/65">
                      작품 소개
                    </h4>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#242825]/85">
                      {nonEmpty(fields.작품소개)}
                    </p>
                  </div>
                )}

                {nonEmpty(fields['작품 속 구절']) && (
                  <div>
                    <h4 className="text-[11px] font-medium tracking-[0.06em] text-[#242825]/65">
                      작품 속 구절
                    </h4>
                    <p className="mt-1 text-xs sm:text-[13px] italic leading-relaxed text-[#242825]/85">
                      {nonEmpty(fields['작품 속 구절'])}
                    </p>
                  </div>
                )}

                {nonEmpty(fields['문학적 의미']) && (
                  <div>
                    <h4 className="text-[11px] font-medium tracking-[0.06em] text-[#242825]/65">
                      문학적 의미
                    </h4>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#242825]/85">
                      {nonEmpty(fields['문학적 의미'])}
                    </p>
                  </div>
                )}

                {nonEmpty(fields.장소소개) && (
                  <div>
                    <h4 className="text-[11px] font-medium tracking-[0.06em] text-[#242825]/65">
                      장소 소개
                    </h4>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#242825]/85">
                      {nonEmpty(fields.장소소개)}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Right Side of Postcard Back: Stamp Box & Destination Address */}
          <div className="sm:col-span-5 flex flex-col justify-between gap-5">
            <div className="flex items-start justify-between">
              <div className="space-y-0.5">
                <span className="block font-postal-mono text-[10px] tracking-[0.18em] text-[#242825]/50 uppercase">
                  POST CARD
                </span>
              </div>
              <div
                className="w-12 h-14 border border-dashed flex items-center justify-center text-[9px] font-postal-mono text-center px-1"
                style={{ borderColor: meta.color, color: meta.color }}
              >
                {meta.stampCode}
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              {nonEmpty(fields.세부분류) && (
                <div className="border-b border-dotted border-[#242825]/25 pb-1.5">
                  <p className="text-[11px] text-[#242825]/55">분류</p>
                  <p className="mt-0.5 text-xs text-[#242825]/85">
                    {nonEmpty(fields.세부분류)}
                  </p>
                </div>
              )}

              <div className="border-b border-dotted border-[#242825]/25 pb-1.5">
                <p className="text-[11px] text-[#242825]/55">장소</p>
                <p className="mt-0.5 text-sm font-medium text-[#242825]">
                  {placeDisplayName}
                </p>
              </div>

              {addressDisplay && (
                <div className="border-b border-dotted border-[#242825]/25 pb-1.5">
                  <p className="text-[11px] text-[#242825]/55">주소</p>
                  <p className="mt-0.5 text-xs sm:text-[13px] text-[#242825]/85 leading-relaxed">
                    {addressDisplay}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </motion.section>
  );
};
