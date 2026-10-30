import type { GENRES, SORT_METHODS } from '@/constants/api';

export interface TracksResponse {
  data: Track[];
}

export interface Track {
  id: string;
  title: string;
  user: { name: string };
  artwork?: {
    '150x150'?: string;
    '480x480'?: string;
    '1000x1000'?: string;
  };
  stream?: {
    url: string;
  };
}

export type Genre = (typeof GENRES)[number];
export type SortMethod = (typeof SORT_METHODS)[number];
