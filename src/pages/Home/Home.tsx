import Dropdown from '@/components/Dropdown/Dropdown';
import Player from '@/components/Player/Player';
import Search from '@/components/Search/Search';
import styles from './Home.module.scss';
import Pagination from '@/components/Pagination/Pagination';
import Recommended from '@/components/Recommended/Recommended';
import { GENRES, SORT_METHODS } from '@/constants/api';
import { useState } from 'react';
import type { Genre, SortMethod } from '@/types/audiusTypes';
import Card from '@/components/Card/Card';
import Loader from '@/components/Loader/Loader';
import useSearchTracks from '@/hooks/useSearchTracks';

export default function Home() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<SortMethod>('popular');
  const [genre, setGenre] = useState<Genre>('All');
  const [tracks, isLoading, error] = useSearchTracks(query, page, sort, genre);

  const trackCount = tracks.length;
  const isNoTracks = !isLoading && !error && trackCount === 0;

  return (
    <div className={styles.home}>
      <Search
        query={query}
        onChange={(value) => {
          setQuery(value);
          setPage(1);
        }}
        placeholder="Search artist, title, album"
      />

      <section className={styles.playerSection}>
        <div className={styles.sort}>
          <div className={styles.dropdown}>
            <span>Sort by</span>
            <Dropdown
              activeOption={sort}
              onChange={(value) => {
                setSort(value);
                setPage(1);
              }}
              options={SORT_METHODS}
              placeholder="Select Sort"
            />
          </div>
          <div className={styles.dropdown}>
            <span>Genre</span>
            <Dropdown
              activeOption={genre}
              onChange={(value) => {
                setGenre(value);
                setPage(1);
              }}
              options={GENRES}
              placeholder="Select Genre"
            />
          </div>
        </div>

        <Player />
      </section>

      <section className={styles.resultsSection}>
        <h2 className={styles.title}>Search results</h2>
        <div className={styles.results}>
          {isLoading && (
            <div className={styles.loader}>
              <Loader />
              <span>Starting a search...</span>
            </div>
          )}
          {error && <p className={styles.error}>{error.message}</p>}
          {isNoTracks && (
            <p className={styles.error}>
              {page === 1 ? 'Not Found' : 'Page is empty'}
            </p>
          )}
          {trackCount !== 0 && (
            <ul className={styles.trackList}>
              {tracks.map((track) => (
                <li key={track.id}>
                  <Card variant="small" track={track} />
                </li>
              ))}
            </ul>
          )}
          {!isLoading && (
            <Pagination page={page} onChange={setPage} count={trackCount} />
          )}
        </div>
      </section>

      <section className={styles.recommendedSection}>
        <h2 className={styles.title}>Recommended</h2>
        <Recommended />
      </section>
    </div>
  );
}
