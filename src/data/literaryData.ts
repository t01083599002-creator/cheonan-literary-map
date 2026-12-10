import rawPlaces from './literaryPlaces.json';
import { LiteraryCategory, LiteraryPlace } from '../types/literary';

const VALID_CATEGORIES = new Set<LiteraryCategory>(['space', 'work', 'author']);

function isNullableCoordinate(val: unknown): val is number | null {
  return val === null || (typeof val === 'number' && Number.isFinite(val));
}

function isValidPlace(item: unknown): item is LiteraryPlace {
  if (!item || typeof item !== 'object') return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    typeof candidate.category === 'string' &&
    VALID_CATEGORIES.has(candidate.category as LiteraryCategory) &&
    isNullableCoordinate(candidate.lat) &&
    isNullableCoordinate(candidate.lng)
  );
}

/**
 * Loads all 37 literary records from src/data/literaryPlaces.json.
 * Records with lat/lng === null are preserved in lists/details without inventing coordinates.
 */
export const literaryPlaces: LiteraryPlace[] = Array.isArray(rawPlaces)
  ? (rawPlaces as unknown[]).filter(isValidPlace)
  : [];

export function hasCoordinates(
  place: LiteraryPlace,
): place is LiteraryPlace & { lat: number; lng: number } {
  return (
    typeof place.lat === 'number' &&
    Number.isFinite(place.lat) &&
    typeof place.lng === 'number' &&
    Number.isFinite(place.lng)
  );
}

/**
 * Resolves JSON image/authorImage/bookImage paths (e.g. "images/MC001.jpg")
 * cleanly for both local dev and GitHub Pages subpath hosting.
 */
export function resolvePlaceImageUrl(image?: string | null): string | null {
  if (!image) return null;
  const trimmed = image.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  const cleanFile = trimmed.replace(/^\/?(public\/)?(images\/)?/, '');
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}images/${cleanFile}`;
}

const INTERNAL_NOTE_PATTERNS: RegExp[] = [
  /\s*정확한\s*지도\s*좌표는\s*추가\s*확인이\s*필요하다\.?/g,
  /\s*정확한\s*설치\s*위치는\s*현장\s*확인이\s*필요하다\.?/g,
  /\s*병원\s*이전\s*이후\s*현재\s*위치는\s*재확인해야\s*한다\.?/g,
  /\s*정확한\s*주소와\s*현재\s*방문\s*가능\s*여부는\s*추가\s*확인이\s*필요하다\.?/g,
  /\s*주소는\s*(?:마을\s*방문을\s*위한|공식\s*관광\s*안내)\s*기준점이다\.?/g,
];

export function cleanDisplayText(value?: string | null): string | null {
  if (typeof value !== 'string') return null;
  let cleaned = value.trim();
  if (!cleaned || cleaned === 'null' || cleaned === 'undefined') {
    return null;
  }
  for (const pattern of INTERNAL_NOTE_PATTERNS) {
    cleaned = cleaned.replace(pattern, '');
  }
  cleaned = cleaned.replace(/\s{2,}/g, ' ').trim();
  return cleaned.length > 0 ? cleaned : null;
}

export function formatDisplayAddress(place: LiteraryPlace): string | null {
  const raw =
    cleanDisplayText(place.address) ?? cleanDisplayText(place.fields?.주소);
  if (!raw) return null;

  let addr = raw.replace(/\s*\(과거 안내 기준\)/g, '').trim();
  if (!addr) return null;

  if (
    place.locationStatus === 'reference' &&
    !/(인근|일대|일원|앞|주변)$/.test(addr)
  ) {
    addr = `${addr} 일대`;
  }

  return addr;
}

export function isUnverifiedSchedule(value?: string | null): boolean {
  const cleaned = cleanDisplayText(value);
  if (!cleaned) return true;
  return cleaned.includes('확인 필요');
}

