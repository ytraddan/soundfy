import { useEffect, useState } from 'react';
import { getTracksByQuery } from '@/services/audius';
import type { Genre, SortMethod, Track } from '@/types/audiusTypes';
import useDebounce from './useDebounce';

export default function useSearchTracks(
  query: string,
  page: number,
  sort: SortMethod,
  genre: Genre,
) {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (query !== debouncedQuery) return;
    let ignore = false;

    async function getTracks() {
      setIsLoading(true);
      setError(null);
      setTracks([]);

      try {
        const tracks = await getTracksByQuery(
          debouncedQuery,
          page,
          sort,
          genre,
        );
        if (ignore) return;

        setTracks(tracks);
      } catch (e) {
        if (ignore) return;

        if (e instanceof Error) {
          setError(e);
        } else {
          setError(new Error('Error while searching for tracks'));
        }
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    getTracks();

    return () => {
      ignore = true;
    };
  }, [debouncedQuery, page, sort, genre, query]);

  return [tracks, isLoading, error] as const;
}
