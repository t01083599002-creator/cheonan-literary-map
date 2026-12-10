import React, { useMemo, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { Search, X } from 'lucide-react';
import {
  cleanDisplayText,
  formatDisplayAddress,
  hasCoordinates,
  literaryPlaces,
  resolvePlaceImageUrl,
} from '../data/literaryData';
import {
  CATEGORY_MAP,
  LiteraryCategory,
  LiteraryPlace,
} from '../types/literary';
import { CategoryStamps } from './CategoryStamps';
import { LiteraryMapCanvas } from './LiteraryMapCanvas';
import { PostcardDetail } from './PostcardDetail';

interface LiteraryMapViewProps {
  reducedMotion: boolean;
  onReadLetterAgain: () => void;
  onReturnToEnvelope: () => void;
}

export const LiteraryMapView: React.FC<LiteraryMapViewProps> = ({
  reducedMotion,
  onReadLetterAgain,
  onReturnToEnvelope,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<
    LiteraryCategory | 'all'
  >('all');
  const [selectedPlace, setSelectedPlace] = useState<LiteraryPlace | null>(
    null,
  );
  const [fitBoundsTrigger, setFitBoundsTrigger] = useState(0);

  const countsByCategory = useMemo(() => {
    const counts: Record<LiteraryCategory, number> = {
      space: 0,
      work: 0,
      author: 0,
    };
    literaryPlaces.forEach((place) => {
      counts[place.category] += 1;
    });
    return counts;
  }, []);

  const filteredPlaces = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return literaryPlaces.filter((place) => {
      if (activeCategory !== 'all' && place.category !== activeCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      const haystacks = [
        place.title,
        place.placeName,
        place.author,
        place.address,
        place.fields?.작품명,
        place.fields?.작가명,
        place.fields?.장소명,
        place.fields?.공간명,
        place.fields?.주소,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystacks.includes(normalizedQuery);
    });
  }, [activeCategory, searchQuery]);

  const coLocatedPlaces = useMemo(() => {
    if (!selectedPlace || !hasCoordinates(selectedPlace)) return [];
    const latKey = selectedPlace.lat.toFixed(6);
    const lngKey = selectedPlace.lng.toFixed(6);
    return filteredPlaces.filter(
      (item) =>
        hasCoordinates(item) &&
        item.lat.toFixed(6) === latKey &&
        item.lng.toFixed(6) === lngKey,
    );
  }, [filteredPlaces, selectedPlace]);

  const handleSelectCategory = (category: LiteraryCategory | 'all') => {
    if (category === 'all') {
      setActiveCategory('all');
      setSearchQuery('');
      setSelectedPlace(null);
      setFitBoundsTrigger((n) => n + 1);
      return;
    }

    setActiveCategory(category);
    if (selectedPlace && selectedPlace.category !== category) {
      setSelectedPlace(null);
    }
  };

  const handleResetAll = () => {
    setSearchQuery('');
    setActiveCategory('all');
    setSelectedPlace(null);
    setFitBoundsTrigger((n) => n + 1);
  };

  return (
    <div className="min-h-screen lg:h-screen w-full flex flex-col bg-[#F5F3EE] text-[#242825]">
      {/* Thin Top Airmail Diagonal Pattern */}
      <div className="h-[6px] w-full airmail-frame shrink-0" aria-hidden="true" />

      {/* Top Editorial Header */}
      <header className="bg-[#FFFFFF] border-b border-[#242825]/12 px-4 py-3 sm:px-6 lg:px-8 shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-brush-title text-[1.45rem] sm:text-[1.85rem] leading-tight tracking-[-0.01em] whitespace-nowrap">
            <span className="text-[#242825]">천안시</span>{' '}
            <span className="text-[#559F4B]">문학구</span>{' '}
            <span className="text-[#3B5F99]">문장동</span>{' '}
            <span className="text-[#CA5C3E]">지도로</span>
          </h1>

          <nav
            aria-label="지도 화면 이동 메뉴"
            className="flex items-center gap-2 sm:gap-3 shrink-0"
          >
            <button
              type="button"
              onClick={onReadLetterAgain}
              className="
                min-h-[40px] px-3.5 py-2
                bg-white text-[#242825] border border-[#242825]/25
                text-xs sm:text-[13px] font-medium tracking-[0.02em]
                hover:border-[#3B5F99] hover:text-[#3B5F99]
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B5F99]
                transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0
              "
            >
              편지 다시 읽기
            </button>
            <button
              type="button"
              onClick={onReturnToEnvelope}
              className="
                min-h-[40px] px-3.5 py-2
                bg-[#1f3968] text-white border border-[#1f3968]
                text-xs sm:text-[13px] font-medium tracking-[0.02em]
                hover:bg-[#172b50] hover:border-[#172b50]
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3968]
                transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0
              "
            >
              봉투로 돌아가기
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Split: Desktop Sidebar Left + Map Right / Mobile Search+Stamps Top + Map Center */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row">
        {/* Search + Stamp Filters + (Desktop) Postcard List */}
        <aside className="w-full lg:w-[390px] xl:w-[410px] shrink-0 bg-[#FDFCF9] border-b lg:border-b-0 lg:border-r border-[#242825]/12 flex flex-col lg:min-h-0">
          {/* Search & Commemorative Stamp Filters */}
          <div className="p-4 sm:p-5 space-y-4 border-b border-[#242825]/10 shrink-0">
            <div>
              <label htmlFor="literary-address-search" className="sr-only">
                문학의 주소 검색
              </label>
              <div className="relative flex items-center">
                <Search
                  className="w-4 h-4 text-[#242825]/50 absolute left-3 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="literary-address-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="문학의 주소 검색"
                  className="
                    w-full min-h-[42px] pl-9 pr-9 py-2
                    bg-white border border-[#242825]/20 text-sm text-[#242825]
                    placeholder:text-[#242825]/45
                    focus:outline-none focus:border-[#1f3968]
                    transition-colors duration-150
                  "
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="검색어 지우기"
                    className="
                      absolute right-2 p-1 text-[#242825]/50 hover:text-[#242825]
                      cursor-pointer
                    "
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <CategoryStamps
              activeCategory={activeCategory}
              onSelectCategory={handleSelectCategory}
              countsByCategory={countsByCategory}
              totalCount={literaryPlaces.length}
            />
          </div>

          {/* Desktop Postcard List Area */}
          <div className="hidden lg:flex flex-1 min-h-0 flex-col">
            <div className="px-5 py-3.5 border-b border-[#242825]/10 flex items-center justify-between bg-[#FAF8F3]/70">
              <h2 className="text-sm font-medium text-[#242825] tracking-[0.03em]">
                도착한 엽서
              </h2>
              <span className="text-xs font-postal-mono text-[#242825]/55 tabular-nums">
                {filteredPlaces.length}
              </span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              <PostcardListContent
                totalPlaces={literaryPlaces.length}
                filteredPlaces={filteredPlaces}
                selectedPlace={selectedPlace}
                onSelectPlace={setSelectedPlace}
                onResetFilters={handleResetAll}
              />
            </div>
          </div>
        </aside>

        {/* Map Area (Center Focus on Mobile, Wide Right Area on Desktop) */}
        <section
          aria-label="천안 문학지도 영역"
          className="relative w-full h-[56vh] min-h-[360px] lg:h-full lg:flex-1"
        >
          <LiteraryMapCanvas
            places={filteredPlaces}
            selectedPlace={selectedPlace}
            fitBoundsTrigger={fitBoundsTrigger}
            onSelectPlace={setSelectedPlace}
          />

          {/* Desktop Postcard Detail Overlay */}
          <div className="hidden lg:block">
            <AnimatePresence>
              {selectedPlace && (
                <PostcardDetail
                  place={selectedPlace}
                  coLocatedPlaces={coLocatedPlaces}
                  reducedMotion={reducedMotion}
                  onSelectPlace={setSelectedPlace}
                  onClose={() => setSelectedPlace(null)}
                />
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Mobile Postcard List Area (Below Map) */}
        <section
          aria-label="도착한 엽서 목록"
          className="lg:hidden bg-[#FDFCF9] border-t border-[#242825]/12"
        >
          <div className="px-4 py-3 border-b border-[#242825]/10 flex items-center justify-between bg-[#FAF8F3]/70">
            <h2 className="text-sm font-medium text-[#242825] tracking-[0.03em]">
              도착한 엽서
            </h2>
            <span className="text-xs font-postal-mono text-[#242825]/55 tabular-nums">
              {filteredPlaces.length}
            </span>
          </div>

          <div className="p-4">
            <PostcardListContent
              totalPlaces={literaryPlaces.length}
              filteredPlaces={filteredPlaces}
              selectedPlace={selectedPlace}
              onSelectPlace={setSelectedPlace}
              onResetFilters={handleResetAll}
            />
          </div>
        </section>
      </div>

      {/* Mobile Bottom-Expanding Postcard Detail */}
      <div className="lg:hidden">
        <AnimatePresence>
          {selectedPlace && (
            <PostcardDetail
              place={selectedPlace}
              coLocatedPlaces={coLocatedPlaces}
              reducedMotion={reducedMotion}
              onSelectPlace={setSelectedPlace}
              onClose={() => setSelectedPlace(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

interface PostcardListContentProps {
  totalPlaces: number;
  filteredPlaces: LiteraryPlace[];
  selectedPlace: LiteraryPlace | null;
  onSelectPlace: (place: LiteraryPlace) => void;
  onResetFilters: () => void;
}

const ListThumbnail: React.FC<{
  rawPath?: string | null;
  alt: string;
}> = ({ rawPath, alt }) => {
  const [failed, setFailed] = useState(false);
  const url = resolvePlaceImageUrl(rawPath);

  if (!url || failed) return null;

  return (
    <div className="w-[74px] h-[56px] shrink-0 bg-[#EFECE5] border border-[#242825]/12 overflow-hidden flex items-center justify-center">
      <img
        src={url}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

const PostcardListContent: React.FC<PostcardListContentProps> = ({
  totalPlaces,
  filteredPlaces,
  selectedPlace,
  onSelectPlace,
  onResetFilters,
}) => {
  if (totalPlaces === 0) {
    return (
      <div className="border border-dashed border-[#242825]/20 bg-white px-5 py-8 text-center space-y-2">
        <p className="text-sm font-medium text-[#242825]">
          아직 도착한 엽서가 없습니다.
        </p>
        <p className="text-xs text-[#242825]/60 leading-relaxed">
          데이터가 연결되면 천안의 문학문화 공간, 작품 속 천안, 작가의 발자취
          장소가 엽서 목록으로 이곳에 놓입니다.
        </p>
      </div>
    );
  }

  if (filteredPlaces.length === 0) {
    return (
      <div className="border border-[#242825]/15 bg-white px-5 py-7 text-center space-y-3">
        <p className="text-sm text-[#242825]/75">
          선택한 조건에 해당하는 엽서가 없습니다.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="
            min-h-[36px] px-4 py-1.5 text-xs font-medium
            border border-[#242825]/25 text-[#242825]
            hover:border-[#1f3968] hover:text-[#1f3968]
            transition-colors duration-150 cursor-pointer
          "
        >
          전체 보기
        </button>
      </div>
    );
  }

  return (
    <ul className="space-y-2.5">
      {filteredPlaces.map((place) => {
        const meta = CATEGORY_MAP[place.category];
        const isSelected = selectedPlace?.id === place.id;
        const secondaryMeta =
          cleanDisplayText(place.author) ||
          cleanDisplayText(place.fields?.세부분류) ||
          null;
        const distinctPlaceName =
          cleanDisplayText(place.placeName) &&
          cleanDisplayText(place.placeName) !== place.title
            ? cleanDisplayText(place.placeName)
            : null;
        const formattedAddress = formatDisplayAddress(place);

        return (
          <li key={place.id}>
            <button
              type="button"
              onClick={() => onSelectPlace(place)}
              className={`
                w-full text-left p-3 border transition-colors duration-150 cursor-pointer
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3968]
                flex items-start gap-3
                ${
                  isSelected
                    ? 'bg-white border-[#1f3968]'
                    : 'bg-white border-[#242825]/14 hover:border-[#242825]/40'
                }
              `}
            >
              <ListThumbnail
                rawPath={place.image}
                alt={place.placeName || place.title}
              />

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[11px] font-medium tracking-[0.04em] whitespace-nowrap"
                    style={{ color: meta.color }}
                  >
                    {meta.label}
                  </span>
                  {secondaryMeta && (
                    <span className="text-[11px] text-[#242825]/60 truncate">
                      {secondaryMeta}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium text-[#242825] truncate">
                  {place.title}
                </p>
                {distinctPlaceName && (
                  <p className="mt-0.5 text-xs text-[#242825]/75 truncate">
                    {distinctPlaceName}
                  </p>
                )}
                {formattedAddress && (
                  <p className="mt-1 text-xs text-[#242825]/55 truncate">
                    {formattedAddress}
                  </p>
                )}
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
};
