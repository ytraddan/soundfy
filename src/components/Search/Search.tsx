import SearchIcon from '@/assets/icons/Search';
import CrossIcon from '@/assets/icons/Cross';
import styles from './Search.module.scss';

interface SearchProps {
  query: string;
  onChange: (query: string) => void;
  placeholder?: string;
}

export default function Search({
  query,
  onChange,
  placeholder = 'Search',
}: SearchProps) {
  return (
    <div className={styles.search}>
      <SearchIcon className={styles.icon} />
      <input
        type="text"
        className={styles.input}
        placeholder={placeholder}
        value={query}
        onChange={(e) => onChange(e.target.value)}
      />
      {query && (
        <button
          className={styles.clear}
          onClick={() => onChange('')}
          type="button"
        >
          <CrossIcon className={styles.icon} />
        </button>
      )}
    </div>
  );
}
