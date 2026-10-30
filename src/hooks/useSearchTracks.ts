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
        if (tracks.length === 0) {
          throw new Error('Not Found');
        }
        setTracks(tracks);
      } catch (e) {
        if (e instanceof Error) {
          setError(e);
        } else {
          setError(new Error('Error while searching for tracks'));
        }
      } finally {
        setIsLoading(false);
      }
    }

    getTracks();
  }, [debouncedQuery, page, sort, genre]);

  return [tracks, isLoading, error] as const;
}
