export type LiteraryCategory = 'space' | 'work' | 'author';

export interface LiteraryPlaceFields {
  등록번호?: string | null;
  공간명?: string | null;
  장소명?: string | null;
  작품명?: string | null;
  작가명?: string | null;
  세부분류?: string | null;
  주소?: string | null;
  공간소개?: string | null;
  주요문학활동?: string | null;
  운영시간?: string | null;
  휴무일?: string | null;
  홈페이지?: string | null;
  SNS?: string | null;
  생몰연도?: string | null;
  주요장르?: string | null;
  장르?: string | null;
  발표연도?: string | null;
  작가소개?: string | null;
  '천안과의 관계'?: string | null;
  대표작품?: string | null;
  장소소개?: string | null;
  작품소개?: string | null;
  '작품 속 구절'?: string | null;
  '문학적 의미'?: string | null;
  대표사진?: string | null;
  작가사진?: string | null;
  작품사진?: string | null;
  [key: string]: string | null | undefined;
}

export interface LiteraryPlace {
  id: string;
  category: LiteraryCategory;
  categoryName?: string;
  title: string;
  placeName?: string | null;
  author?: string | null;
  address: string;
  image?: string | null;
  authorImage?: string | null;
  bookImage?: string | null;
  lat: number | null;
  lng: number | null;
  locationStatus?: string;
  coordinateSource?: string | null;
  coordinateNote?: string | null;
  fields?: LiteraryPlaceFields;
}

export interface CategoryMeta {
  id: LiteraryCategory;
  label: string;
  color: string;
  stampCode: string;
}

export const CATEGORY_LIST: CategoryMeta[] = [
  {
    id: 'space',
    label: '문학문화 공간',
    color: '#559F4B',
    stampCode: 'SPACE',
  },
  {
    id: 'work',
    label: '작품 속 천안',
    color: '#3B5F99',
    stampCode: 'WORK',
  },
  {
    id: 'author',
    label: '작가의 발자취',
    color: '#CA5C3E',
    stampCode: 'AUTHOR',
  },
];

export const CATEGORY_MAP: Record<LiteraryCategory, CategoryMeta> = {
  space: CATEGORY_LIST[0],
  work: CATEGORY_LIST[1],
  author: CATEGORY_LIST[2],
};
