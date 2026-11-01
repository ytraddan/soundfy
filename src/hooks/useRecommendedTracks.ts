import { getRandomTracks } from '@/services/audius';
import type { Track } from '@/types/audiusTypes';
import { useEffect, useState } from 'react';

export default function useRecommendedTracks() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function getTracks() {
      try {
        const tracks = await getRandomTracks();
        setTracks(tracks);
      } catch (e) {
        if (e instanceof Error) {
          setError(e);
        } else {
          setError(new Error('Error while loading recommended tracks'));
        }
      } finally {
        setIsLoading(false);
      }
    }

    getTracks();
  }, []);

  return [tracks, isLoading, error] as const;
}
