import {
  AUDIUS_URL,
  RANDOM_TRACKS_LIMIT,
  TRACKS_PER_PAGE,
} from '@/constants/api';
import type {
  TracksResponse,
  SortMethod,
  Genre,
  Track,
} from '@/types/audiusTypes';
import axios from 'axios';

const audius = axios.create({
  baseURL: AUDIUS_URL,
  timeout: 10000,
});

const cache: Map<string, Track[]> = new Map();

export async function getTracksByQuery(
  query: string,
  page: number,
  sort: SortMethod,
  genre: Genre,
) {
  const key = `${query}${sort}${page}${genre}`;

  if (cache.has(key)) {
    return cache.get(key)!;
  }

  const { data: res } = await audius.get<TracksResponse>(`/tracks/search`, {
    params: {
      query,
      sort_method: sort,
      limit: TRACKS_PER_PAGE,
      offset: (page - 1) * TRACKS_PER_PAGE,
      genre: genre === 'All' ? undefined : genre,
    },
  });

  cache.set(key, res.data);
  return res.data;
}

export async function getRandomTracks() {
  const { data: res } = await audius.get<TracksResponse>(
    `/tracks/feeling-lucky`,
    {
      params: {
        limit: RANDOM_TRACKS_LIMIT,
      },
    },
  );
  return res.data;
}
